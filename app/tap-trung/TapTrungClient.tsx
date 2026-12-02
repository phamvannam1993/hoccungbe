'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { speakText, stopSpeaking, unlockAudio } from '../components/edu/utils/speech';
import { playCorrect, playWrong } from '../lib/celebrate';
import { getCurrentChildId, listChildren } from '../lib/childData';
import { ghiTapTrung, lichSuTapTrung, type PhienTapTrung } from '../lib/giaDinh';

/**
 * Phiên tập trung: hẹn giờ 5–10 phút, ba trò luyện chú ý luân phiên, đếm số lần rời màn hình.
 * "Tập trung" là điểm yếu phụ huynh chọn nhiều nhất khi tạo hồ sơ bé (42/128, 02/12/2026).
 * Thời gian chỉ tính khi màn hình đang hiện — tab ẩn / khoá máy là "rời màn hình".
 */

type Tro = 'schulte' | 'nghe' | 'khac';
const TEN_TRO: Record<Tro, string> = { schulte: 'Bảng số', nghe: 'Nghe lệnh Hổ Con', khac: 'Tìm hình khác' };
const THU_TU: Tro[] = ['schulte', 'nghe', 'khac'];

/** Số giây từ mốc `tu` tới giờ (gọi trong xử lý sự kiện). */
function giayTu(tu: number): number {
  return Math.round((Date.now() - tu) / 1000);
}

function tron<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/* ── Bảng số Schulte: chạm 1 → N theo thứ tự ── */
function Schulte({ canh, onXong }: { canh: number; onXong: (giay: number) => void }) {
  const [so] = useState(() => tron(Array.from({ length: canh * canh }, (_, i) => i + 1)));
  const [can, setCan] = useState(1);
  const [sai, setSai] = useState<number | null>(null);
  const batDau = useRef(0);
  useEffect(() => {
    batDau.current = Date.now();
  }, []);
  const cham = (n: number) => {
    if (n === can) {
      if (n === canh * canh) {
        playCorrect();
        onXong(giayTu(batDau.current));
      }
      setCan(n + 1);
    } else {
      setSai(n);
      playWrong();
      setTimeout(() => setSai(null), 350);
    }
  };
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-center text-lg font-bold text-slate-700">
        Chạm lần lượt từ 1 đến {canh * canh}. Tìm số <b className="kid-display text-2xl text-sky-700">{Math.min(can, canh * canh)}</b>
      </p>
      <div className="grid w-full max-w-sm gap-2" style={{ gridTemplateColumns: `repeat(${canh}, minmax(0, 1fr))` }}>
        {so.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => cham(n)}
            disabled={n < can}
            className={`kid-display aspect-square rounded-xl text-2xl font-black transition ${n < can ? 'bg-green-100 text-green-400' : sai === n ? 'animate-pulse bg-rose-200 text-rose-800' : 'bg-white text-slate-800 shadow-[0_3px_0_#cbd5e1] active:translate-y-0.5'}`}
            aria-label={`Số ${n}`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Nghe lệnh: Hổ Con đọc lệnh, chạm đúng hình; câu không có "Hổ Con bảo" thì KHÔNG chạm ── */
const HINH = [
  { ten: 'hình tròn', ve: 'rounded-full' },
  { ten: 'hình vuông', ve: 'rounded-md' },
];
const MAU = [
  { ten: 'đỏ', lop: 'bg-red-500' },
  { ten: 'xanh dương', lop: 'bg-blue-500' },
  { ten: 'vàng', lop: 'bg-yellow-400' },
];
type Lenh = { hinh: number; mau: number; boQua: boolean };

function NgheLenh({ onXong }: { onXong: (phanTram: number) => void }) {
  const SO_LENH = 8;
  const [o] = useState(() => tron(HINH.flatMap((_, h) => MAU.map((__, m) => ({ hinh: h, mau: m })))));
  const [lenh, setLenh] = useState<Lenh | null>(null);
  const [i, setI] = useState(0);
  const [dung, setDung] = useState(0);
  const [phanHoi, setPhanHoi] = useState('');
  const hen = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const dungRef = useRef(0);

  const xongRef = useRef(onXong);
  const tiepRef = useRef<(so: number) => void>(() => undefined);
  useEffect(() => {
    xongRef.current = onXong;
    tiepRef.current = (so: number) => {
      clearTimeout(hen.current);
      if (so >= SO_LENH) {
        xongRef.current(Math.round((dungRef.current / SO_LENH) * 100));
        return;
      }
      const l: Lenh = { hinh: Math.floor(Math.random() * HINH.length), mau: Math.floor(Math.random() * MAU.length), boQua: Math.random() < 0.25 };
      setLenh(l);
      setI(so);
      speakText(`${l.boQua ? '' : 'Hổ Con bảo: '}chạm vào ${HINH[l.hinh].ten} màu ${MAU[l.mau].ten}`, { lang: 'vi-VN', rate: 0.95 });
      // 5 giây không chạm: đúng nếu là câu "bẫy" (không có Hổ Con bảo), sai nếu là lệnh thật.
      hen.current = setTimeout(() => {
        if (l.boQua) {
          dungRef.current++;
          setDung(dungRef.current);
          setPhanHoi('Giỏi! Hổ Con không bảo nên con không chạm.');
        } else setPhanHoi('Hết giờ rồi — lần sau nhanh hơn nhé.');
        tiepRef.current(so + 1);
      }, 5000);
    };
  });

  useEffect(() => {
    const t = setTimeout(() => tiepRef.current(0), 600);
    return () => {
      clearTimeout(t);
      clearTimeout(hen.current);
      stopSpeaking();
    };
  }, []);

  const cham = (h: number, m: number) => {
    if (!lenh) return;
    const ok = !lenh.boQua && h === lenh.hinh && m === lenh.mau;
    if (ok) {
      dungRef.current++;
      setDung(dungRef.current);
      playCorrect();
      setPhanHoi('Đúng rồi!');
    } else {
      playWrong();
      setPhanHoi(lenh.boQua ? 'Ồ, Hổ Con đâu có bảo! Nghe kỹ chữ "Hổ Con bảo" nhé.' : 'Chưa đúng hình — nghe lại kỹ nhé.');
    }
    tiepRef.current(i + 1);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-center text-lg font-bold text-slate-700">
        Lệnh {Math.min(i + 1, SO_LENH)}/{SO_LENH} · Chỉ chạm khi nghe <b>&quot;Hổ Con bảo&quot;</b>
      </p>
      <button
        type="button"
        onClick={() => lenh && speakText(`${lenh.boQua ? '' : 'Hổ Con bảo: '}chạm vào ${HINH[lenh.hinh].ten} màu ${MAU[lenh.mau].ten}`, { lang: 'vi-VN', rate: 0.95 })}
        className="rounded-xl border border-violet-300 bg-violet-50 px-3 py-2 text-sm font-extrabold text-violet-700"
      >
        🔊 Nghe lại
      </button>
      <div className="grid w-full max-w-sm grid-cols-3 gap-3">
        {o.map(({ hinh, mau }) => (
          <button
            key={`${hinh}-${mau}`}
            type="button"
            onClick={() => cham(hinh, mau)}
            aria-label={`${HINH[hinh].ten} màu ${MAU[mau].ten}`}
            className="grid aspect-square place-items-center rounded-2xl bg-white shadow-[0_3px_0_#cbd5e1]"
          >
            <span className={`h-3/5 w-3/5 ${HINH[hinh].ve} ${MAU[mau].lop}`} />
          </button>
        ))}
      </div>
      <p role="status" className="min-h-6 text-center font-bold text-slate-600">
        {phanHoi} {dung > 0 && <span className="text-green-700">· đúng {dung}</span>}
      </p>
    </div>
  );
}

/* ── Tìm hình khác: lưới hình giống nhau, có một hình khác ── */
const CAP = [
  ['🐱', '🐯'], ['🍎', '🍅'], ['🌞', '🌝'], ['🐟', '🐠'], ['⭐', '🌟'], ['🚗', '🚕'], ['🐶', '🐺'], ['🌷', '🌹'],
];
function taoDe(m: number) {
  const [goc, khac] = CAP[Math.floor(Math.random() * CAP.length)];
  const canh = Math.min(6, 3 + Math.floor(m / 2));
  return { goc, khac, canh, viTri: Math.floor(Math.random() * canh * canh) };
}

function TimKhac({ onXong }: { onXong: () => void }) {
  const SO_MAN = 6;
  const [man, setMan] = useState(0);
  const [de, setDe] = useState(() => taoDe(0));
  const cham = (k: number) => {
    if (k !== de.viTri) {
      playWrong();
      return;
    }
    playCorrect();
    if (man + 1 >= SO_MAN) return onXong();
    setMan(man + 1);
    setDe(taoDe(man + 1));
  };
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-center text-lg font-bold text-slate-700">
        Màn {man + 1}/{SO_MAN} · Tìm hình <b>khác</b> các hình còn lại
      </p>
      <div className="grid w-full max-w-sm gap-1.5" style={{ gridTemplateColumns: `repeat(${de.canh}, minmax(0, 1fr))` }}>
        {Array.from({ length: de.canh * de.canh }, (_, k) => (
          <button key={k} type="button" onClick={() => cham(k)} className="grid aspect-square place-items-center rounded-lg bg-white text-2xl sm:text-3xl" aria-label={`Ô ${k + 1}`}>
            {k === de.viTri ? de.khac : de.goc}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Trang ── */
export default function TapTrungClient() {
  const [phut, setPhut] = useState(10);
  const [ten, setTen] = useState('con');
  const [lop, setLop] = useState(2);
  const [lichSu, setLichSu] = useState<PhienTapTrung[]>([]);
  const [chay, setChay] = useState(false);
  const [giay, setGiay] = useState(0); // giây đã tập trung (màn hình hiện)
  const [roiMan, setRoiMan] = useState(0);
  const [vong, setVong] = useState(0);
  const [kq, setKq] = useState<{ schulte: number[]; nghe: number[] }>({ schulte: [], nghe: [] });
  const [xong, setXong] = useState<{ sao: number } | null>(null);
  const batDau = useRef(0);

  useEffect(() => {
    const id = getCurrentChildId();
    if (!id) return;
    void listChildren().then((ds) => {
      const c = ds.find((k) => k.id === id);
      if (c) {
        setTen(c.nickname || c.fullName);
        setLop(Number(c.currentLevel) || 2);
      }
    }).catch(() => undefined);
    void lichSuTapTrung(id).then(setLichSu);
  }, []);

  // Đồng hồ: chỉ đếm khi màn hình đang hiện; rời màn hình (ẩn tab, khoá máy, chuyển app) thì cộng một lần.
  useEffect(() => {
    if (!chay) return;
    const t = setInterval(() => {
      if (document.visibilityState === 'visible') setGiay((g) => g + 1);
    }, 1000);
    const doi = () => {
      if (document.visibilityState === 'hidden') setRoiMan((r) => r + 1);
    };
    document.addEventListener('visibilitychange', doi);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', doi);
    };
  }, [chay]);

  const ketThuc = useCallback(async () => {
    setChay(false);
    stopSpeaking();
    const id = getCurrentChildId();
    const p: PhienTapTrung = {
      giay,
      roiMan,
      vong,
      schulteGiay: kq.schulte.length ? Math.min(...kq.schulte) : null,
      nghePhanTram: kq.nghe.length ? Math.round(kq.nghe.reduce((a, b) => a + b, 0) / kq.nghe.length) : null,
      batDau: batDau.current,
    };
    let sao = 0;
    if (id) {
      sao = await ghiTapTrung(id, p).catch(() => 0);
      void lichSuTapTrung(id).then(setLichSu);
    }
    setXong({ sao });
  }, [giay, roiMan, vong, kq]);

  const ketThucRef = useRef(ketThuc);
  useEffect(() => {
    ketThucRef.current = ketThuc;
    if (chay && giay >= phut * 60) {
      const t = setTimeout(() => void ketThucRef.current(), 0);
      return () => clearTimeout(t);
    }
  });

  const tro = THU_TU[vong % THU_TU.length];
  const quaVong = () => setVong((v) => v + 1);
  const conLai = Math.max(0, phut * 60 - giay);
  const truoc = lichSu[0];

  if (xong) {
    const p = { giay, roiMan };
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-12 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-teal-100 text-4xl" aria-hidden>
          🧘
        </span>
        <h1 className="kid-display text-3xl font-black">Xong phiên tập trung!</h1>
        <div className="grid w-full grid-cols-3 gap-2">
          {[
            { so: Math.round(p.giay / 60), nhan: 'phút tập trung' },
            { so: p.roiMan, nhan: 'lần rời màn hình' },
            { so: vong, nhan: 'trò hoàn thành' },
          ].map((x) => (
            <div key={x.nhan} className="rounded-2xl border border-teal-200 bg-white py-3">
              <div className="kid-display text-2xl font-black text-teal-800">{x.so}</div>
              <div className="text-xs text-slate-500">{x.nhan}</div>
            </div>
          ))}
        </div>
        {lichSu[1] && (
          <p className="text-slate-700">
            Lần trước: {Math.round(lichSu[1].giay / 60)} phút, rời màn hình {lichSu[1].roiMan} lần.{' '}
            {p.roiMan < lichSu[1].roiMan ? 'Hôm nay con giữ tập trung tốt hơn!' : p.giay > lichSu[1].giay ? 'Hôm nay con ngồi lâu hơn!' : 'Mai mình thử ít rời màn hình hơn nhé.'}
          </p>
        )}
        {xong.sao > 0 && <p className="font-extrabold text-amber-700">+{xong.sao} sao cho phiên đủ 10 phút!</p>}
        <div className="flex gap-2">
          <button type="button" onClick={() => { setXong(null); setGiay(0); setRoiMan(0); setVong(0); setKq({ schulte: [], nghe: [] }); }} className="min-h-12 rounded-2xl bg-teal-700 px-5 font-black text-white">
            Về đầu
          </button>
          <Link href="/hoc-hom-nay" className="grid min-h-12 place-items-center rounded-2xl border border-slate-300 px-5 font-bold">
            Học bài hôm nay
          </Link>
        </div>
      </div>
    );
  }

  if (!chay) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-6">
        <header className="flex flex-col gap-1">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700">Luyện tập trung</span>
          <h1 className="kid-display text-3xl font-black text-slate-900">Phiên tập trung của {ten}</h1>
          <p className="text-slate-600">Ba trò chơi ngắn luân phiên: tìm số theo thứ tự, nghe lệnh Hổ Con, tìm hình khác. Ngồi yên một chỗ, đừng chuyển sang app khác nhé.</p>
        </header>
        <div className="flex items-center gap-2" role="group" aria-label="Thời lượng phiên">
          {[5, 10].map((p) => (
            <button key={p} type="button" aria-pressed={phut === p} onClick={() => setPhut(p)} className={`min-h-11 rounded-xl px-4 font-extrabold ${phut === p ? 'bg-teal-700 text-white' : 'border border-slate-200 bg-white text-slate-600'}`}>
              {p} phút
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            unlockAudio();
            batDau.current = Date.now();
            setChay(true);
          }}
          className="kid-display min-h-16 rounded-2xl bg-teal-700 text-xl font-black text-white shadow-[0_4px_0_#115e59]"
        >
          Bắt đầu
        </button>
        {lichSu.length > 0 && (
          <section className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4" aria-labelledby="tt-lich-su">
            <h2 id="tt-lich-su" className="font-extrabold">
              Các phiên gần đây
            </h2>
            <div className="flex h-24 items-end gap-1.5" role="img" aria-label={`Phút tập trung của ${Math.min(10, lichSu.length)} phiên gần nhất`}>
              {lichSu.slice(0, 10).reverse().map((p) => (
                <div key={p.batDau} className="flex flex-1 flex-col items-center gap-1">
                  <div className="w-full rounded-t-md bg-teal-600" style={{ height: `${Math.max(6, (Math.min(p.giay, 600) / 600) * 80)}px` }} title={`${Math.round(p.giay / 60)} phút`} />
                  <span className="text-[10px] text-slate-500">{p.roiMan}↗</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500">Cột = phút tập trung (tối đa 10), số dưới cột = lần rời màn hình.{truoc ? ` Lần gần nhất: ${Math.round(truoc.giay / 60)} phút.` : ''}</p>
          </section>
        )}
      </div>
    );
  }

  const pct = (giay / (phut * 60)) * 100;
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative h-14 w-14" role="img" aria-label={`Còn ${Math.floor(conLai / 60)} phút ${conLai % 60} giây`}>
            <svg viewBox="0 0 36 36" className="h-14 w-14 -rotate-90">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#ccfbf1" strokeWidth="4" />
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#0f766e" strokeWidth="4" strokeDasharray={`${(pct / 100) * 97.4} 97.4`} strokeLinecap="round" />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-xs font-black tabular-nums">
              {Math.floor(conLai / 60)}:{String(conLai % 60).padStart(2, '0')}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold">{TEN_TRO[tro]}</span>
            <span className="text-xs text-slate-500">Rời màn hình: {roiMan} lần</span>
          </div>
        </div>
        <button type="button" onClick={() => void ketThuc()} className="text-sm font-bold text-slate-500 underline">
          Dừng
        </button>
      </div>
      <div className="rounded-3xl bg-teal-50 p-4">
        {tro === 'schulte' && (
          <Schulte
            key={vong}
            canh={lop <= 2 ? 4 : 5}
            onXong={(g) => {
              setKq((k) => ({ ...k, schulte: [...k.schulte, g] }));
              quaVong();
            }}
          />
        )}
        {tro === 'nghe' && (
          <NgheLenh
            key={vong}
            onXong={(p) => {
              setKq((k) => ({ ...k, nghe: [...k.nghe, p] }));
              quaVong();
            }}
          />
        )}
        {tro === 'khac' && <TimKhac key={vong} onXong={quaVong} />}
      </div>
    </div>
  );
}
