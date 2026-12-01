'use client';

import { useEffect, useRef, useState } from 'react';
import { speakEnglishSlow, speakText, unlockAudio } from '../components/edu/utils/speech';
import { playCorrect, playWrong } from '../lib/celebrate';
import { getCurrentChildId, listChildren } from '../lib/childData';
import { CAU_MOI_VONG, CUOC_THI, deTheoDang, deVong, DIEM_QUA_VONG, PHUT_MOI_VONG, SO_VONG, type CauOnThi, type CuocThi } from '../lib/onThi';
import { addStars } from '../lib/stars';

type Diem = Record<string, number>; // "cuoc:lop:vong" | "cuoc:lop:dang:ma" → điểm cao nhất
const khoa = (id: number) => `bhh_onthi_${id}`;

function docDiem(id: number): Diem {
  try {
    return JSON.parse(localStorage.getItem(khoa(id)) || '{}') as Diem;
  } catch {
    return {};
  }
}

const MAU: Record<CuocThi, { nen: string; chu: string; vien: string; dam: string }> = {
  toan: { nen: 'bg-violet-50', chu: 'text-violet-700', vien: 'border-violet-200', dam: 'bg-violet-700' },
  tv: { nen: 'bg-pink-50', chu: 'text-pink-700', vien: 'border-pink-200', dam: 'bg-pink-700' },
  ta: { nen: 'bg-teal-50', chu: 'text-teal-700', vien: 'border-teal-200', dam: 'bg-teal-700' },
};

type Luot = { ma: string; tieuDe: string; de: CauOnThi[]; vong?: number; lan?: number };

export default function OnThiClient() {
  const [cuoc, setCuoc] = useState<CuocThi>('tv');
  const [lop, setLop] = useState(2);
  const [diem, setDiem] = useState<Diem>({});
  const [luot, setLuot] = useState<Luot | null>(null);

  useEffect(() => {
    const id = getCurrentChildId();
    setDiem(docDiem(id));
    if (id)
      void listChildren()
        .then((ds) => {
          const l = Number(ds.find((k) => k.id === id)?.currentLevel);
          if (l >= 1 && l <= 5) setLop(l);
        })
        .catch(() => undefined);
  }, []);

  const luu = (ma: string, d: number): number => {
    const id = getCurrentChildId();
    const moi = { ...docDiem(id), [ma]: Math.max(d, docDiem(id)[ma] ?? 0) };
    let sao = 0;
    try {
      localStorage.setItem(khoa(id), JSON.stringify(moi));
      const k = `bhh_onthi_sao_${id}_${ma}`;
      if (id && d >= DIEM_QUA_VONG && !localStorage.getItem(k)) {
        localStorage.setItem(k, '1');
        sao = 5;
        addStars(id, sao);
      }
    } catch {
      /* bỏ qua */
    }
    setDiem(moi);
    return sao;
  };

  if (luot) return <LamBai key={`${luot.ma}:${luot.lan ?? 0}`} luot={luot} cuoc={cuoc} onXong={(d) => luu(luot.ma, d)} onThoat={() => setLuot(null)} onLai={() => setLuot({ ...luot, lan: (luot.lan ?? 0) + 1, de: luot.vong ? luot.de : deTheoDang(cuoc, lop, luot.ma.split(':')[3], String(Date.now())) })} />;

  const ct = CUOC_THI[cuoc];
  const m = MAU[cuoc];
  const diemVong = (v: number) => diem[`${cuoc}:${lop}:${v}`];
  const moVong = (v: number) => v === 1 || (diemVong(v - 1) ?? 0) >= DIEM_QUA_VONG;
  const vongHienTai = Array.from({ length: SO_VONG }, (_, i) => i + 1).find((v) => moVong(v) && (diemVong(v) ?? 0) < DIEM_QUA_VONG) ?? SO_VONG;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-5">
      <header className="flex flex-col gap-0.5">
        <h1 className="kid-display text-3xl font-black text-slate-900">Ôn thi theo vòng</h1>
        <p className="text-sm text-slate-600">Ôn đúng dạng câu của các sân chơi, khó dần từng vòng. Đạt {DIEM_QUA_VONG}/10 để mở vòng sau.</p>
      </header>

      <div role="tablist" aria-label="Sân chơi" className="grid grid-cols-3 gap-2">
        {(Object.keys(CUOC_THI) as CuocThi[]).map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={c === cuoc}
            onClick={() => setCuoc(c)}
            className={`min-h-12 rounded-2xl px-2 text-sm font-extrabold leading-tight ${c === cuoc ? `${MAU[c].dam} text-white` : 'border border-slate-200 bg-white text-slate-600'}`}
          >
            {CUOC_THI[c].ten}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <label htmlFor="ot-lop" className="text-sm font-bold text-slate-600">
          Lớp
        </label>
        <select id="ot-lop" value={lop} onChange={(e) => setLop(Number(e.target.value))} className="min-h-10 rounded-xl border border-slate-200 bg-white px-2 font-bold">
          {[1, 2, 3, 4, 5].map((l) => (
            <option key={l} value={l}>
              Lớp {l}
            </option>
          ))}
        </select>
      </div>

      <section className={`flex flex-col gap-3 rounded-[20px] border ${m.vien} ${m.nen} p-4`}>
        <div className="flex items-baseline justify-between gap-2">
          <span className={`text-sm font-extrabold ${m.chu}`}>
            Lộ trình {ct.mon} lớp {lop}
          </span>
          <span className={`text-sm font-extrabold ${m.chu}`}>
            Vòng {vongHienTai} / {SO_VONG}
          </span>
        </div>
        <ol className="grid grid-cols-5 gap-2">
          {Array.from({ length: SO_VONG }, (_, i) => i + 1).map((v) => {
            const d = diemVong(v);
            const mo = moVong(v);
            const qua = (d ?? 0) >= DIEM_QUA_VONG;
            return (
              <li key={v}>
                <button
                  type="button"
                  disabled={!mo}
                  onClick={() => setLuot({ ma: `${cuoc}:${lop}:${v}`, tieuDe: `Vòng ${v}`, de: deVong(cuoc, lop, v), vong: v })}
                  aria-label={`Vòng ${v}${d !== undefined ? `, điểm cao nhất ${d}/10` : ''}${mo ? '' : ', chưa mở'}`}
                  className={`flex aspect-square w-full flex-col items-center justify-center rounded-2xl border-2 font-black ${qua ? 'border-green-600 bg-green-600 text-white' : v === vongHienTai ? `${m.dam} border-transparent text-white` : mo ? 'border-slate-200 bg-white text-slate-700' : 'border-dashed border-slate-300 bg-white/60 text-slate-400'}`}
                >
                  <span className="kid-display text-lg">{v}</span>
                  {d !== undefined && <span className="text-[10px]">{d}/10</span>}
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-[15px] font-extrabold">Luyện riêng từng dạng</h2>
        {ct.dang.map((d) => {
          const ma = `${cuoc}:${lop}:dang:${d.ma}`;
          return (
            <button
              key={d.ma}
              type="button"
              onClick={() => setLuot({ ma, tieuDe: d.ten, de: deTheoDang(cuoc, lop, d.ma) })}
              className="flex min-h-14 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 text-left"
            >
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-extrabold">{d.ten}</span>
                <span className="text-xs text-slate-500">
                  {CAU_MOI_VONG} câu · đề mới mỗi lần
                </span>
              </span>
              <span className={`text-sm font-extrabold ${diem[ma] !== undefined ? 'text-green-700' : 'text-slate-400'}`}>{diem[ma] !== undefined ? `${diem[ma]}/10` : 'Chưa làm'}</span>
            </button>
          );
        })}
      </section>
      <p className="text-xs text-slate-500">Câu hỏi do Bé Hay Học soạn theo dạng đề, không phải đề thi chính thức của ban tổ chức.</p>
    </div>
  );
}

function LamBai({ luot, cuoc, onXong, onThoat, onLai }: { luot: Luot; cuoc: CuocThi; onXong: (d: number) => number; onThoat: () => void; onLai: () => void }) {
  const [i, setI] = useState(0);
  const [chonLc, setChonLc] = useState<number | null>(null);
  const [dung, setDung] = useState(0);
  const [conGiay, setConGiay] = useState(PHUT_MOI_VONG * 60);
  const [ketQua, setKetQua] = useState<{ diem: number; sao: number } | null>(null);
  const m = MAU[cuoc];
  const cau = luot.de[i];
  const tenDang = CUOC_THI[cuoc].dang.find((d) => d.ma === cau?.kieu)?.ten ?? '';

  // Đếm ngược theo mốc giờ; hết giờ thì nộp bài với số câu đúng tới lúc đó.
  const [hetLuc] = useState(() => Date.now() + PHUT_MOI_VONG * 60_000);
  const moiNhat = useRef({ dung, onXong });
  useEffect(() => {
    moiNhat.current = { dung, onXong };
  });
  useEffect(() => {
    if (ketQua) return;
    const t = setInterval(() => {
      const con = Math.round((hetLuc - Date.now()) / 1000);
      setConGiay(Math.max(0, con));
      if (con <= 0) {
        clearInterval(t);
        const { dung: d, onXong: xong } = moiNhat.current;
        setKetQua({ diem: d, sao: xong(d) });
      }
    }, 1000);
    return () => clearInterval(t);
  }, [ketQua, hetLuc]);

  if (ketQua) {
    const qua = ketQua.diem >= DIEM_QUA_VONG;
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-14 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-amber-100 text-4xl" aria-hidden>
          {qua ? '🏆' : '💪'}
        </span>
        <h1 className="kid-display text-3xl font-black">
          {luot.tieuDe}: {ketQua.diem}/{CAU_MOI_VONG}
        </h1>
        <p className="text-slate-700">{qua ? (luot.vong ? 'Qua vòng rồi! Vòng sau đã mở.' : 'Làm tốt lắm!') : `Cần ${DIEM_QUA_VONG}/10 để qua. Làm lại nhé, đề vẫn vậy để con thấy mình tiến bộ.`}</p>
        {ketQua.sao > 0 && <p className="font-extrabold text-amber-700">+{ketQua.sao} sao!</p>}
        <div className="flex gap-2">
          <button type="button" onClick={onLai} className={`min-h-12 rounded-2xl px-5 font-black text-white ${m.dam}`}>
            Làm lại
          </button>
          <button type="button" onClick={onThoat} className="min-h-12 rounded-2xl border border-slate-300 px-5 font-bold">
            Về lộ trình
          </button>
        </div>
      </div>
    );
  }

  if (!cau) return null;
  const nghe = () => {
    if (!cau.nghe) return;
    unlockAudio();
    if (cau.nghe.lang === 'en') speakEnglishSlow(cau.nghe.text);
    else speakText(cau.nghe.text, { lang: 'vi-VN' });
  };
  const tl = (k: number) => {
    if (chonLc !== null) return;
    setChonLc(k);
    if (k === cau.dung) {
      setDung((d) => d + 1);
      playCorrect();
    } else playWrong();
  };
  const tiep = () => {
    if (i + 1 < luot.de.length) {
      setI(i + 1);
      setChonLc(null);
    } else setKetQua({ diem: dung, sao: onXong(dung) });
  };
  const phut = Math.max(0, Math.floor(conGiay / 60));
  const giay = Math.max(0, conGiay % 60);

  return (
    <div className="mx-auto flex min-h-[80vh] w-full max-w-xl flex-col gap-4 px-4 py-5">
      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={onThoat} className="text-sm font-bold text-slate-500 underline">
          Thoát
        </button>
        <span className={`text-sm font-extrabold ${m.chu}`}>
          {luot.tieuDe} · Câu {i + 1}/{luot.de.length}
        </span>
        <span className={`tabular-nums text-sm font-extrabold ${conGiay < 60 ? 'text-rose-700' : 'text-slate-600'}`} aria-label={`Còn ${phut} phút ${giay} giây`}>
          {phut}:{String(giay).padStart(2, '0')}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-2 ${m.dam}`} style={{ width: `${(i / luot.de.length) * 100}%` }} />
      </div>
      <section className={`flex flex-col gap-3 rounded-[20px] border ${m.vien} bg-white p-5`}>
        <span className={`self-start rounded-lg ${m.nen} px-2 py-0.5 text-xs font-extrabold ${m.chu}`}>Dạng: {tenDang}</span>
        <p className="kid-display text-xl font-black leading-snug">{cau.de}</p>
        {cau.nghe && (cau.kieu === 'nghe' || chonLc !== null) && (
          <button type="button" onClick={nghe} className="min-h-10 self-start rounded-xl border border-violet-300 bg-violet-50 px-3 text-sm font-extrabold text-violet-700">
            🔊 Nghe
          </button>
        )}
      </section>
      <div className="grid grid-cols-2 gap-2.5">
        {cau.lc.map((lc, k) => {
          const la = chonLc !== null && k === cau.dung ? 'border-green-600 bg-green-50 text-green-800' : chonLc === k ? 'border-rose-500 bg-rose-50 text-rose-800' : 'border-slate-200 bg-white';
          return (
            <button key={k} type="button" onClick={() => tl(k)} disabled={chonLc !== null} className={`min-h-14 rounded-2xl border-2 px-3 text-base font-extrabold ${la}`}>
              {lc}
            </button>
          );
        })}
      </div>
      {chonLc !== null && (
        <div className="flex flex-col gap-3" aria-live="polite">
          <p className={`font-extrabold ${chonLc === cau.dung ? 'text-green-700' : 'text-rose-700'}`}>
            {chonLc === cau.dung ? 'Đúng rồi!' : `Đáp án đúng: ${cau.lc[cau.dung]}`}
            {cau.giaiThich && <span className="mt-1 block text-sm font-normal text-slate-600">{cau.giaiThich}</span>}
          </p>
          <button type="button" onClick={tiep} className={`kid-display min-h-12 rounded-2xl text-lg font-black text-white ${m.dam}`}>
            {i + 1 < luot.de.length ? 'Câu tiếp' : 'Xem kết quả'}
          </button>
        </div>
      )}
    </div>
  );
}
