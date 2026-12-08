'use client';

import { useEffect, useRef, useState } from 'react';
import { getCurrentChildId, listChildren } from '../lib/childData';
import { DAU, cacBuoc, goiYMot, ketQua, loiGiai, nhanXetSai, sinhBai, type BaiToan, type BangCot, type BuocNho } from '../lib/giaSu';
import { addStars } from '../lib/stars';
import { docSo, useNoi } from '../lib/useNoi';

const SO_CAU = 10;
type Tin = { ai: 'ho' | 'be'; text: string };

function BangDatTinh({ bang }: { bang: BangCot }) {
  const A = String(bang.a).split('');
  const B = String(bang.b).split('');
  const rong = Math.max(A.length, B.length, bang.ketQua.length);
  const dem = (ds: string[]) => [...Array(rong - ds.length).fill(''), ...ds];
  const kq = [...bang.ketQua].reverse();
  const nho = [...bang.nho].reverse();
  const daCo = (i: number) => kq[kq.length - rong + i] ?? null;
  const o = 'grid h-9 w-9 place-items-center';
  if (bang.op === ':') return null;
  return (
    <div className="flex justify-center rounded-2xl border border-dashed border-sky-300 bg-white p-3.5" aria-label="Bảng đặt tính">
      <div className="kid-display grid gap-y-1 text-center text-[26px] font-black" style={{ gridTemplateColumns: `28px repeat(${rong}, 40px)` }}>
        <span />
        {Array.from({ length: rong }, (_, i) => (
          <span key={`n${i}`} className="text-sm text-pink-700">
            {nho[nho.length - rong + i] ?? ''}
          </span>
        ))}
        <span />
        {dem(A).map((d, i) => (
          <span key={`a${i}`} className={o}>
            {d}
          </span>
        ))}
        <span>{DAU[bang.op]}</span>
        {dem(B).map((d, i) => (
          <span key={`b${i}`} className={o}>
            {d}
          </span>
        ))}
        <span />
        {Array.from({ length: rong }, (_, i) => {
          const d = daCo(i);
          return (
            <span key={`k${i}`} className={`border-t-[3px] border-slate-800 ${d === null ? 'text-sky-700' : 'text-green-700'}`}>
              {d ?? '?'}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function GiaSuClient() {
  const [lop, setLop] = useState(2);
  const [cau, setCau] = useState(1);
  const [bai, setBai] = useState<BaiToan | null>(null);
  const [muc, setMuc] = useState(0); // 0 chưa gợi ý · 1 · 2 (từng bước) · 3 (lời giải)
  const [buoc, setBuoc] = useState<BuocNho[]>([]);
  const [iBuoc, setIBuoc] = useState(0);
  const [bang, setBang] = useState<BangCot | null>(null);
  const [tin, setTin] = useState<Tin[]>([]);
  const [nhap, setNhap] = useState('');
  const [traLoiSai, setTraLoiSai] = useState<number | null>(null);
  const [xong, setXong] = useState(false); // câu này đã xong
  const [diem, setDiem] = useState(0);
  const [tongKet, setTongKet] = useState<string | null>(null);
  const noi = useNoi('vi-VN');
  const cuoi = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = getCurrentChildId();
    if (id) void listChildren().then((ds) => {
      const l = Number(ds.find((k) => k.id === id)?.currentLevel);
      if (l) setLop(l);
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    moi(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lop]);

  useEffect(() => {
    cuoi.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [tin]);

  // Bé nói xong → điền số vào ô.
  useEffect(() => {
    if (!noi.chu) return;
    const n = docSo(noi.chu);
    if (n !== null) setNhap(String(n));
  }, [noi.chu]);

  function moi(so: number) {
    const b = sinhBai(lop);
    setBai(b);
    setCau(so);
    setMuc(0);
    setBuoc([]);
    setIBuoc(0);
    setBang(null);
    setTraLoiSai(null);
    setXong(false);
    setNhap('');
    setTin([{ ai: 'ho', text: b.loiVan ? 'Con đọc kỹ đề rồi viết phép tính và kết quả nhé.' : 'Con tính xem bằng mấy nào!' }]);
  }

  if (!bai) return null;
  const dung = ketQua(bai);
  const dangTungBuoc = muc === 2 && iBuoc < buoc.length;

  const len = (t: Tin[]) => setTin((cu) => [...cu, ...t]);

  const goiYTiep = (mucMoi: number) => {
    if (mucMoi === 1) {
      setMuc(1);
      len([{ ai: 'ho', text: goiYMot(bai) }]);
    } else if (mucMoi === 2) {
      const bs = cacBuoc(bai);
      setMuc(2);
      setBuoc(bs);
      setIBuoc(0);
      setBang({ a: bai.a, b: bai.b, op: bai.op, ketQua: [], nho: [] });
      len([{ ai: 'ho', text: `Mình làm từng bước nhé. ${bs[0].hoi}` }]);
    } else {
      setMuc(3);
      setXong(true);
      len([{ ai: 'ho', text: 'Đây là lời giải, con so với bài mình xem sai ở đâu nhé:' }, ...loiGiai(bai).map((t) => ({ ai: 'ho' as const, text: t }))]);
    }
  };

  const gui = (e: React.FormEvent) => {
    e.preventDefault();
    const n = docSo(nhap);
    if (n === null || xong) return;
    setNhap('');
    if (dangTungBuoc) {
      const b = buoc[iBuoc];
      if (n === b.dapAn) {
        const tiep = iBuoc + 1;
        setIBuoc(tiep);
        if (b.bang) setBang(b.bang);
        len([{ ai: 'be', text: `Bằng ${n} ạ` }, { ai: 'ho', text: tiep < buoc.length ? `${b.khen} ${buoc[tiep].hoi}` : `${b.khen} Vậy ${bai.a} ${DAU[bai.op]} ${bai.b} bằng mấy?` }]);
      } else {
        len([{ ai: 'be', text: `Bằng ${n} ạ` }, { ai: 'ho', text: `Chưa đúng, thử lại nha: ${b.hoi}` }]);
      }
      return;
    }
    if (n === dung) {
      setXong(true);
      if (muc <= 1) setDiem((d) => d + 1);
      len([{ ai: 'be', text: String(n) }, { ai: 'ho', text: muc === 0 ? 'Giỏi quá! Đúng ngay từ đầu!' : 'Đúng rồi! Con tự làm được đấy!' }]);
      return;
    }
    setTraLoiSai(n);
    len([{ ai: 'be', text: String(n) }, { ai: 'ho', text: nhanXetSai(bai, n) }]);
    goiYTiep(Math.min(3, muc + 1));
  };

  const cauTiep = () => {
    if (cau < SO_CAU) return moi(cau + 1);
    const tot = diem >= 7;
    const id = getCurrentChildId();
    let sao = 0;
    try {
      const khoa = `bhh_giasu_${id}_${new Date().toDateString()}`;
      if (id && tot && !localStorage.getItem(khoa)) {
        localStorage.setItem(khoa, '1');
        addStars(id, 3);
        sao = 3;
      }
    } catch {
      /* bỏ qua */
    }
    setTongKet(`Con tự làm đúng ${diem}/${SO_CAU} câu${sao ? ' và được +3 sao' : ''}!`);
  };

  if (tongKet) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-16 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-orange-100 text-4xl" aria-hidden>
          🐯
        </span>
        <h1 className="kid-display text-3xl font-black">Xong 10 câu!</h1>
        <p className="text-lg text-slate-700">{tongKet}</p>
        <button type="button" onClick={() => { setTongKet(null); setDiem(0); moi(1); }} className="kid-display min-h-12 rounded-2xl bg-sky-700 px-6 font-black text-white">
          Làm lượt mới
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[80vh] w-full max-w-xl flex-col gap-3.5 bg-sky-50/60 px-4 py-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-slate-500">
          Toán lớp {lop} · Câu {cau} / {SO_CAU}
        </span>
        <span className="rounded-xl border border-sky-200 bg-sky-50 px-2.5 py-1 text-sm font-extrabold text-sky-700">{muc ? `Gợi ý ${muc} / 3` : 'Chưa dùng gợi ý'}</span>
      </div>

      <section className="flex flex-col gap-2.5 rounded-[20px] border border-sky-200 bg-white p-4">
        {bai.loiVan && <p className="text-[15px] leading-relaxed">{bai.loiVan}</p>}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="kid-display text-2xl font-black">
            {bai.a} {DAU[bai.op]} {bai.b} =
          </span>
          {traLoiSai !== null && !xong && (
            <>
              <span className="kid-display grid h-12 min-w-[72px] place-items-center rounded-xl border-2 border-pink-700 bg-pink-50 px-2 text-2xl font-black text-pink-700">{traLoiSai}</span>
              <span className="text-sm font-bold text-pink-700">Chưa đúng</span>
            </>
          )}
          {xong && <span className="kid-display grid h-12 min-w-[72px] place-items-center rounded-xl border-2 border-green-700 bg-green-50 px-2 text-2xl font-black text-green-700">{dung}</span>}
        </div>
      </section>

      <div className="flex flex-col gap-2.5" aria-live="polite">
        {tin.map((t, i) =>
          t.ai === 'ho' ? (
            <div key={i} className="flex items-start gap-2.5">
              <span className="kid-display grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange-200 text-xs font-black text-orange-700" aria-hidden>
                Hổ
              </span>
              <p className="rounded-[4px_16px_16px_16px] border border-slate-200 bg-white px-3.5 py-2.5 text-[15px] leading-relaxed">{t.text}</p>
            </div>
          ) : (
            <p key={i} className="self-end rounded-[16px_4px_16px_16px] bg-sky-700 px-3.5 py-2.5 text-[15px] text-white">
              {t.text}
            </p>
          ),
        )}
        <div ref={cuoi} />
      </div>

      {bang && <BangDatTinh bang={bang} />}

      <div className="flex-1" />

      {xong ? (
        <button type="button" onClick={cauTiep} className="kid-display min-h-14 rounded-2xl bg-sky-700 text-lg font-black text-white">
          {cau < SO_CAU ? 'Câu tiếp theo' : 'Xem kết quả'}
        </button>
      ) : (
        <>
          <form onSubmit={gui} className="flex gap-2.5">
            {noi.coHoTro && (
              <button
                type="button"
                aria-label={noi.dangNghe ? 'Dừng nghe' : 'Nói câu trả lời'}
                aria-pressed={noi.dangNghe}
                onClick={() => (noi.dangNghe ? noi.dung() : noi.batDau())}
                className={`grid h-14 w-14 shrink-0 place-items-center rounded-full ${noi.dangNghe ? 'bg-pink-600' : 'bg-sky-700'}`}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="9" y="3" width="6" height="11" rx="3" />
                  <path d="M5 11a7 7 0 0014 0" />
                  <path d="M12 18v3" />
                </svg>
              </button>
            )}
            <label htmlFor="gs-tra-loi" className="sr-only">
              Câu trả lời
            </label>
            <input
              id="gs-tra-loi"
              value={nhap || noi.tamThoi}
              onChange={(e) => setNhap(e.target.value)}
              placeholder={dangTungBuoc ? 'Trả lời bước này…' : 'Gõ kết quả…'}
              inputMode="numeric"
              autoComplete="off"
              className="min-h-14 min-w-0 flex-1 rounded-2xl border border-sky-200 bg-white px-4 text-base"
            />
            <button type="submit" className="min-h-14 rounded-2xl bg-slate-900 px-4 font-black text-white">
              Gửi
            </button>
          </form>
          {noi.loi && <p className="text-center text-sm font-bold text-rose-700">{noi.loi}</p>}
          <div className="flex justify-center gap-4 text-sm font-bold">
            {muc < 2 && (
              <button type="button" onClick={() => goiYTiep(muc + 1)} className="text-sky-700 underline">
                Gợi ý cho con
              </button>
            )}
            {muc >= 2 && (
              <button type="button" onClick={() => goiYTiep(3)} className="text-slate-500 underline">
                Xem lời giải
              </button>
            )}
          </div>
        </>
      )}
      <p className="text-center text-xs text-slate-500">Hổ Con không nói đáp án. Hết 3 gợi ý mới hiện lời giải để bé tự so.</p>
    </div>
  );
}
