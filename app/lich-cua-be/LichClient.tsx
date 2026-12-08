'use client';

// Lịch của bé: tờ lịch hôm nay + dải tuần (thứ Hai → Chủ nhật), đố 10 câu về thứ – ngày, và ngày đặc biệt bố mẹ thêm.
// Câu hỏi đọc to; chọn sai thì lắc nhẹ và đọc gợi ý. Mọi chỗ ngẫu nhiên sinh một lần khi bấm "Đố bé" (không khi vẽ).

import { useEffect, useState } from 'react';
import { speakText, unlockAudio } from '../components/edu/utils/speech';
import { getCurrentChildId } from '../lib/childData';
import { addStars } from '../lib/stars';
import { docDacBiet, ghiDacBiet, soNgayToi, taoCau, THU, thuNho, TUAN, type CauLich, type NgayDacBiet, type ToLich } from '../lib/lichCuaBe';

const ngayCua = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function ToLichVe({ l, to = false }: { l: ToLich; to?: boolean }) {
  return (
    <div className={`mx-auto overflow-hidden rounded-2xl bg-white text-center shadow-md ring-1 ring-slate-200 ${to ? 'w-40' : 'w-32'}`} role="img" aria-label={`Tờ lịch ${THU[l.thu]}, ngày ${l.ngay} tháng ${l.thang}`}>
      <div className="bg-rose-500 py-1 text-sm font-black text-white">THÁNG {l.thang}</div>
      <div className={`kid-display font-black leading-tight text-slate-800 ${to ? 'text-7xl' : 'text-6xl'}`}>{l.ngay}</div>
      <div className={`pb-2 font-black ${l.thu === 0 ? 'text-rose-600' : 'text-slate-700'}`}>{THU[l.thu]}</div>
    </div>
  );
}

function DaiTuan({ tuan, sang }: { tuan: { thu: number; ngay: number }[]; sang?: number }) {
  return (
    <div className="grid grid-cols-7 gap-1 text-center" role="table" aria-label="Lịch một tuần">
      {tuan.map((x) => (
        <div key={x.thu} role="cell" className={`rounded-xl py-1.5 ${x.ngay === sang ? 'bg-pink-500 text-white' : x.thu === 0 ? 'bg-rose-50 text-rose-700' : 'bg-slate-50 text-slate-700'}`}>
          <div className="text-[10px] font-bold leading-tight sm:text-xs">{x.thu === 0 ? 'CN' : `T${x.thu + 1}`}</div>
          <div className="kid-display text-lg font-black leading-tight">{x.ngay}</div>
        </div>
      ))}
    </div>
  );
}

export default function LichClient() {
  const [homNay, setHomNay] = useState<Date | null>(null);
  const [id, setId] = useState(0);
  const [dacBiet, setDacBiet] = useState<NgayDacBiet[]>([]);
  const [cau, setCau] = useState<CauLich[] | null>(null);
  const [i, setI] = useState(0);
  const [dung, setDung] = useState<string | null>(null);
  const [lac, setLac] = useState<{ x: string; lan: number } | null>(null);
  const [diem, setDiem] = useState(0);
  const [ten, setTen] = useState('');
  const [ngay, setNgay] = useState('');

  useEffect(() => {
    queueMicrotask(() => {
      const d = new Date();
      const cid = getCurrentChildId();
      setHomNay(d);
      setId(cid);
      setDacBiet(docDacBiet(cid));
    });
  }, []);

  if (!homNay) return <div className="h-72 animate-pulse rounded-[28px] bg-white/70" aria-label="Đang tải lịch" />;

  // Tuần hiện tại: thứ Hai → Chủ nhật
  const lui = (homNay.getDay() + 6) % 7;
  const tuanNay = TUAN.map((thu, k) => {
    const d = new Date(homNay.getFullYear(), homNay.getMonth(), homNay.getDate() - lui + k);
    return { thu, ngay: d.getDate() };
  });
  const sapToi = dacBiet.map((d) => ({ ...d, con: soNgayToi(d.ngay, homNay) })).filter((d) => d.con >= 0).sort((a, b) => a.con - b.con);

  const doc = (c: CauLich) => setTimeout(() => speakText(c.hoi), 200);
  const batDau = () => {
    unlockAudio();
    const ds = taoCau(Math.random, homNay, dacBiet);
    setCau(ds);
    setI(0);
    setDiem(0);
    setDung(null);
    setLac(null);
    doc(ds[0]);
  };
  const chon = (x: string) => {
    if (!cau || dung) return;
    const c = cau[i];
    if (x === c.dung) {
      setDung(x);
      if (!lac) setDiem((d) => d + 1);
      speakText(`Đúng rồi! ${c.dung}.`);
      setTimeout(() => {
        setDung(null);
        setLac(null);
        if (i + 1 < cau.length) {
          setI(i + 1);
          doc(cau[i + 1]);
        } else {
          setI(cau.length);
          if (id) addStars(id, 1);
          speakText('Giỏi quá! Bé xong 10 câu về lịch rồi!');
        }
      }, 1500);
    } else {
      setLac((s) => ({ x, lan: (s?.lan ?? 0) + 1 }));
      speakText(`Chưa đúng. ${c.goiY}`);
    }
  };

  const c = cau && i < cau.length ? cau[i] : null;
  return (
    <div className="grid gap-4">
      {/* Hôm nay */}
      <section className="grid items-center gap-4 rounded-[28px] bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:grid-cols-[auto_1fr] sm:p-6">
        <ToLichVe l={{ thu: homNay.getDay(), ngay: homNay.getDate(), thang: homNay.getMonth() + 1 }} to />
        <div className="min-w-0">
          <p className="kid-display text-xl font-black text-slate-800">
            Hôm nay là {thuNho(homNay.getDay())}, ngày {homNay.getDate()} tháng {homNay.getMonth() + 1}
          </p>
          <p className="mb-3 text-sm text-slate-500">Một tuần lễ có 7 ngày: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.</p>
          <DaiTuan tuan={tuanNay} sang={homNay.getDate()} />
          {sapToi.length ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {sapToi.slice(0, 4).map((d) => (
                <li key={d.id} className="rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-amber-800">
                  🎈 {d.ten}: {d.con === 0 ? 'hôm nay!' : `còn ${d.con} ngày`}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {/* Đố bé */}
      <section className="rounded-[28px] bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
        {!cau ? (
          <div className="text-center">
            <p className="kid-display text-xl font-black text-slate-800">Đố bé về thứ, ngày trong tuần</p>
            <p className="mt-1 text-sm text-slate-500">10 câu, Hổ Con đọc to từng câu. Xong được 1 ngôi sao.</p>
            <button type="button" onClick={batDau} className="kid-display mt-4 min-h-[56px] rounded-full px-8 text-lg font-black text-white" style={{ background: 'var(--brand-grad)' }}>
              Đố bé
            </button>
          </div>
        ) : c ? (
          <div className="grid gap-4">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => speakText(c.hoi)} aria-label="Nghe lại câu hỏi" className="grid h-14 w-14 flex-none place-items-center rounded-full text-2xl text-white" style={{ background: 'var(--brand-grad)' }}>
                <span aria-hidden>🔊</span>
              </button>
              <p className="kid-display text-lg font-black leading-snug text-slate-800 sm:text-xl">{c.hoi}</p>
            </div>
            {c.toLich ? <ToLichVe l={c.toLich} /> : null}
            {c.tuan ? <DaiTuan tuan={c.tuan} /> : null}
            <div className={`grid gap-3 ${c.chon.length > 3 ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {c.chon.map((x) => (
                <button
                  key={`${i}-${x}-${lac?.x === x ? lac.lan : 0}`}
                  type="button"
                  onClick={() => chon(x)}
                  className={`kid-display min-h-[64px] rounded-2xl border-4 px-2 text-lg font-black transition ${dung === x ? 'border-emerald-400 bg-emerald-50 text-emerald-800' : lac?.x === x ? 'vm-lac border-rose-200 bg-white text-slate-700' : 'border-slate-200 bg-white text-slate-700 hover:border-purple-300'}`}
                >
                  {x}
                </button>
              ))}
            </div>
            <div className="flex justify-center gap-1.5" aria-label={`Câu ${i + 1} trên ${cau.length}`}>
              {cau.map((_, k) => (
                <span key={k} className={`h-2.5 rounded-full ${k === i ? 'w-7 bg-pink-500' : k < i ? 'w-2.5 bg-emerald-500' : 'w-2.5 bg-slate-200'}`} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center">
            <p className="kid-display text-2xl font-black text-slate-800">Bé đúng ngay {diem}/{cau.length} câu! 🎉</p>
            <p className="mt-1 text-sm text-slate-500">{id ? 'Bé được thêm 1 ngôi sao.' : 'Tạo hồ sơ bé để nhận sao.'}</p>
            <button type="button" onClick={batDau} className="kid-display mt-4 min-h-[56px] rounded-full px-8 text-lg font-black text-white" style={{ background: 'var(--brand-grad)' }}>
              Đố tiếp 10 câu
            </button>
          </div>
        )}
      </section>

      {/* Ngày đặc biệt */}
      <section className="rounded-[28px] bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6">
        <h2 className="kid-display text-lg font-black text-slate-800">Ngày đặc biệt của bé</h2>
        <p className="text-sm text-slate-500">Bố mẹ thêm sinh nhật, ngày đi chơi… Bé tập đếm còn mấy ngày; ngày nào còn dưới 10 ngày sẽ vào câu đố.</p>
        <form
          className="mt-3 flex flex-wrap items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!ten.trim() || !ngay) return;
            const ds = [...dacBiet, { id: `${Date.now()}`, ten: ten.trim(), ngay }];
            setDacBiet(ds);
            ghiDacBiet(id, ds);
            setTen('');
            setNgay('');
          }}
        >
          <label className="grid gap-1 text-sm font-bold text-slate-600" htmlFor="ten-ngay">
            Tên ngày
            <input id="ten-ngay" value={ten} onChange={(e) => setTen(e.target.value.slice(0, 40))} placeholder="sinh nhật bé" className="min-h-[44px] rounded-xl border-2 border-slate-200 px-3" />
          </label>
          <label className="grid gap-1 text-sm font-bold text-slate-600" htmlFor="ngay-db">
            Ngày
            <input id="ngay-db" type="date" min={ngayCua(homNay)} value={ngay} onChange={(e) => setNgay(e.target.value)} className="min-h-[44px] rounded-xl border-2 border-slate-200 px-3" />
          </label>
          <button type="submit" className="min-h-[44px] rounded-full bg-amber-500 px-5 font-black text-white">Thêm</button>
        </form>
        {dacBiet.length ? (
          <ul className="mt-3 grid gap-1.5">
            {dacBiet.map((d) => {
              const con = soNgayToi(d.ngay, homNay);
              return (
                <li key={d.id} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm">
                  <span className="font-bold text-slate-800">{d.ten}</span>
                  <span className="text-slate-500">{d.ngay.split('-').reverse().join('/')}</span>
                  <span className="ml-auto font-bold text-amber-700">{con > 0 ? `còn ${con} ngày` : con === 0 ? 'hôm nay' : 'đã qua'}</span>
                  <button
                    type="button"
                    aria-label={`Xoá ${d.ten}`}
                    onClick={() => {
                      const ds = dacBiet.filter((x) => x.id !== d.id);
                      setDacBiet(ds);
                      ghiDacBiet(id, ds);
                    }}
                    className="rounded-full px-2 text-slate-400 hover:text-rose-600"
                  >
                    ✕
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
      </section>
    </div>
  );
}
