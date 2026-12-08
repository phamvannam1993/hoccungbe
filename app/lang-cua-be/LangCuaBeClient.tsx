'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { childStreak, getCurrentChildId, listChildren, type Child } from '../lib/childData';
import { baoDuSao, CAI_DAT_EVENT, caiDatTrenMay, docCaiDat, type CaiDat } from '../lib/giaDinh';
import { getStarState, STARS_EVENT, type StarState } from '../lib/stars';

/**
 * Làng của bé: mỗi công trình mọc lên khi TỔNG sao từng kiếm đạt mốc — sao chỉ có từ việc học,
 * làng không tiêu sao (bộ sưu tập vẫn tiêu riêng) và không có gì để mua bằng tiền.
 */
export const CONG_TRINH = [
  { ma: 'nha', ten: 'Nhà của bé', can: 0, mau: 'bg-amber-200', mai: 'bg-orange-700', x: 6, w: 22, h: 22 },
  { ma: 'toan', ten: 'Nhà sách · Toán', can: 30, mau: 'bg-violet-200', mai: 'bg-violet-700', x: 32, w: 18, h: 30 },
  { ma: 'tv', ten: 'Tháp chữ · TV', can: 60, mau: 'bg-pink-200', mai: 'bg-pink-700', x: 54, w: 14, h: 40 },
  { ma: 'ta', ten: 'Vườn Anh ngữ', can: 100, mau: 'bg-teal-200', mai: 'bg-teal-700', x: 72, w: 22, h: 18 },
  { ma: 'ho', ten: 'Hồ cá', can: 150, mau: 'bg-sky-300', mai: '', x: 10, w: 26, h: 8 },
  { ma: 'san', ten: 'Sân chơi', can: 220, mau: 'bg-lime-300', mai: '', x: 40, w: 20, h: 8 },
  { ma: 'sao', ten: 'Đài ngắm sao', can: 300, mau: 'bg-indigo-200', mai: 'bg-indigo-700', x: 64, w: 12, h: 46 },
  { ma: 'cau', ten: 'Cầu vồng', can: 400, mau: 'bg-rose-200', mai: '', x: 78, w: 18, h: 8 },
] as const;

export default function LangCuaBeClient() {
  const [be, setBe] = useState<Child | null>(null);
  const [vi, setVi] = useState<StarState>({ balance: 0, earned: 0, awarded: [] });
  const [cd, setCd] = useState<CaiDat | null>(null);
  const [chuoi, setChuoi] = useState(0);
  const [tin, setTin] = useState('');
  const [san, setSan] = useState(false);

  useEffect(() => {
    const id = getCurrentChildId();
    setSan(true);
    if (!id) return;
    const nap = () => {
      setVi(getStarState(id));
      setCd(caiDatTrenMay(id));
    };
    nap();
    void listChildren().then((ds) => setBe(ds.find((k) => k.id === id) ?? null)).catch(() => undefined);
    void docCaiDat(id).then(setCd);
    void childStreak(id).then((s) => setChuoi(s?.currentStreak ?? 0)).catch(() => undefined);
    window.addEventListener(STARS_EVENT, nap);
    window.addEventListener(CAI_DAT_EVENT, nap);
    return () => {
      window.removeEventListener(STARS_EVENT, nap);
      window.removeEventListener(CAI_DAT_EVENT, nap);
    };
  }, []);

  if (san && !be && !getCurrentChildId()) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-16 text-center">
        <h1 className="kid-display text-3xl font-black">Làng của bé</h1>
        <p className="text-slate-600">Tạo hồ sơ bé để bắt đầu xây làng — học bài nào, làng lớn thêm chút đó.</p>
        <Link href="/ho-so-be" className="rounded-2xl bg-green-700 px-5 py-3 font-black text-white">
          Tạo hồ sơ bé
        </Link>
      </div>
    );
  }

  const ten = be?.nickname || be?.fullName || 'bé';
  const da = CONG_TRINH.filter((c) => vi.earned >= c.can);
  const tiep = CONG_TRINH.find((c) => vi.earned < c.can);
  const loiHo = tiep ? `Thêm ${tiep.can - vi.earned} sao nữa là ${tiep.ten} mọc lên!` : 'Làng đã đủ hết rồi, giỏi quá!';

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-5">
      <header className="flex items-center justify-between gap-3">
        <h1 className="kid-display text-3xl font-black text-slate-900">Làng của {ten}</h1>
        <span className="kid-display rounded-xl border border-amber-200 bg-amber-50 px-3 py-1 text-base font-black text-amber-800">★ {vi.balance} sao</span>
      </header>

      <div className="relative h-72 overflow-hidden rounded-[22px] border border-green-200 bg-sky-200" role="img" aria-label={`Làng có ${da.length} công trình: ${da.map((c) => c.ten).join(', ')}. ${loiHo}`}>
        <div className="absolute inset-x-0 bottom-0 h-[42%] bg-green-300" />
        {CONG_TRINH.map((c) => {
          const co = vi.earned >= c.can;
          const nen = c.h <= 8; // hồ, sân, cầu: nằm trên mặt đất
          return (
            <div key={c.ma} className="absolute" style={{ left: `${c.x}%`, width: `${c.w}%`, bottom: nen ? '12%' : '38%' }}>
              {co ? (
                <div className="flex flex-col items-center">
                  {c.mai && <div className={`h-6 w-[120%] ${c.mai}`} style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }} />}
                  <div className={`w-full rounded-md ${c.mau}`} style={{ height: `${c.h * 2.4}px` }} />
                  {!nen && <span className="mt-1 w-[130%] text-center text-[10px] font-extrabold leading-tight text-green-900">{c.ten}</span>}
                </div>
              ) : c === tiep ? (
                <div className="flex aspect-square w-full items-center justify-center rounded-lg border-[3px] border-dashed border-green-700 p-1 text-center text-[11px] font-extrabold leading-tight text-green-800">
                  {c.ten}
                  <br />
                  còn {c.can - vi.earned} sao
                </div>
              ) : null}
            </div>
          );
        })}
        <div className="absolute bottom-[4%] left-[36%] flex items-end gap-2">
          <span className="kid-display grid h-16 w-16 place-items-center rounded-full border-[3px] border-white bg-orange-200 text-sm font-black text-orange-700">Hổ Con</span>
          <span className="mb-6 max-w-[150px] rounded-xl bg-white px-2.5 py-1.5 text-xs font-bold leading-snug">{loiHo}</span>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-slate-600">Làng chỉ lớn lên khi bé học. Không bán vật phẩm, không mua bằng tiền.</p>

      <section className="flex flex-col gap-3 rounded-[18px] border border-pink-200 bg-white p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-[15px] font-extrabold text-pink-700">Quà thật bố mẹ hứa</h2>
          <Link href="/gia-dinh" className="text-xs text-slate-500 underline">
            Bố mẹ đặt trong phần Gia đình
          </Link>
        </div>
        {!cd?.qua.length && <p className="text-sm text-slate-500">Chưa có quà nào. Rủ bố mẹ đặt một món quà để cùng cố gắng nhé!</p>}
        {cd?.qua.map((q) => {
          const du = vi.earned >= q.stars;
          const pct = Math.min(100, Math.round((vi.earned / q.stars) * 100));
          return (
            <div key={q.id} className="flex flex-col gap-1.5">
              <div className="flex justify-between gap-2 text-sm">
                <span className="font-bold">{q.title}</span>
                <span className={`font-extrabold ${du ? 'text-green-700' : 'text-pink-700'}`}>{q.traoAt ? 'Đã nhận quà' : du ? 'Đã đủ!' : `${vi.earned}/${q.stars} sao`}</span>
              </div>
              <div className={`h-2.5 overflow-hidden rounded-full ${du ? 'bg-green-50' : 'bg-pink-50'}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={q.title}>
                <div className={`h-2.5 ${du ? 'bg-green-700' : 'bg-pink-400'}`} style={{ width: `${pct}%` }} />
              </div>
              {du && !q.traoAt && (
                <button
                  type="button"
                  disabled={!!q.baoDuAt}
                  onClick={() =>
                    void baoDuSao(be?.id ?? getCurrentChildId(), q.id)
                      .then(() => setTin('Đã báo bố mẹ rồi!'))
                      .catch((e: Error) => setTin(e.message))
                  }
                  className="min-h-11 rounded-xl bg-green-700 text-sm font-extrabold text-white disabled:bg-green-100 disabled:text-green-800"
                >
                  {q.baoDuAt ? 'Đã báo bố mẹ — chờ bố mẹ trao quà nhé' : 'Báo bố mẹ: con đã đủ sao!'}
                </button>
              )}
            </div>
          );
        })}
        {tin && (
          <p role="status" className="text-sm font-bold text-green-700">
            {tin}
          </p>
        )}
      </section>

      <div className="grid grid-cols-3 gap-2">
        {[
          { so: chuoi, nhan: 'ngày liên tiếp', mau: 'text-orange-700' },
          { so: da.length, nhan: 'công trình', mau: 'text-violet-700' },
          { so: vi.earned, nhan: 'sao đã kiếm', mau: 'text-sky-700' },
        ].map((x) => (
          <div key={x.nhan} className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-1.5 py-2.5">
            <span className={`kid-display text-xl font-black ${x.mau}`}>{x.so}</span>
            <span className="text-xs text-slate-600">{x.nhan}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
