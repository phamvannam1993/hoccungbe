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
// Ảnh lấy từ kho ảnh từ vựng (vocab_images: dia-diem, thien-nhien, phuong-tien), cắt vuông, lưu ở public/lang-cua-be.
export const CONG_TRINH = [
  { ma: 'nha', ten: 'Nhà của bé', can: 0, nen: 'bg-amber-100' },
  { ma: 'toan', ten: 'Thư viện Toán', can: 30, nen: 'bg-violet-100' },
  { ma: 'tv', ten: 'Trường Tiếng Việt', can: 60, nen: 'bg-pink-100' },
  { ma: 'ta', ten: 'Vườn Anh ngữ', can: 100, nen: 'bg-teal-100' },
  { ma: 'ho', ten: 'Hồ cá', can: 150, nen: 'bg-sky-100' },
  { ma: 'san', ten: 'Sân chơi', can: 220, nen: 'bg-lime-100' },
  { ma: 'sao', ten: 'Tàu ngắm sao', can: 300, nen: 'bg-indigo-100' },
  { ma: 'cau', ten: 'Khinh khí cầu', can: 400, nen: 'bg-rose-100' },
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
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-5">
      <header className="flex items-center justify-between gap-3">
        <h1 className="kid-display text-3xl font-black text-slate-900">Làng của {ten}</h1>
        <span className="kid-display rounded-xl border border-amber-200 bg-amber-50 px-3 py-1 text-base font-black text-amber-800">★ {vi.balance} sao</span>
      </header>

      <div className="flex items-end gap-2">
        <img src="/icons/06_ho_con_doc_sach.png" alt="" className="h-20 w-20 shrink-0 object-contain" />
        <p className="kid-display relative mb-3 rounded-2xl rounded-bl-none border-2 border-amber-200 bg-white px-3 py-2 text-base font-black leading-snug text-slate-800">{loiHo}</p>
      </div>

      <ul className="grid grid-cols-2 gap-3 rounded-[22px] bg-gradient-to-b from-sky-100 via-sky-50 to-green-100 p-3 sm:grid-cols-4" aria-label={`Làng có ${da.length}/${CONG_TRINH.length} công trình`}>
        {CONG_TRINH.map((c) => {
          const co = vi.earned >= c.can;
          const ke = c === tiep;
          const truoc = da.at(-1)?.can ?? 0; // tiep luôn đứng ngay sau công trình cuối đã mở
          const pct = ke ? Math.round(((vi.earned - truoc) / (c.can - truoc)) * 100) : 0;
          return (
            <li key={c.ma} className={`relative flex flex-col overflow-hidden rounded-2xl ${co ? `${c.nen} shadow-[0_3px_0_rgba(0,0,0,0.08)]` : ke ? 'border-[3px] border-dashed border-green-600 bg-white' : 'bg-white/60'}`}>
              <div className="relative aspect-square">
                <img src={`/lang-cua-be/${c.ma}.webp`} alt={co ? c.ten : ''} loading="lazy" className={`h-full w-full object-cover ${co ? '' : ke ? 'opacity-40 grayscale' : 'opacity-20 blur-[2px] grayscale'}`} />
                {!co && (
                  <span className="absolute inset-0 grid place-items-center">
                    <span className={`kid-display flex items-center gap-1 rounded-full px-3 py-1 text-sm font-black ${ke ? 'bg-green-600 text-white' : 'bg-white/90 text-slate-500'}`}>
                      <img src="/icons/11_ngoi_sao_lon.png" alt="" className="h-4 w-4" /> {ke ? `còn ${c.can - vi.earned}` : c.can}
                    </span>
                  </span>
                )}
              </div>
              <span className={`px-2 py-1.5 text-center text-xs font-extrabold leading-tight ${co ? 'text-slate-800' : 'text-slate-500'}`}>{c.ten}</span>
              {ke && (
                <span className="mx-2 mb-2 block h-2 overflow-hidden rounded-full bg-green-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Tiến độ ${c.ten}`}>
                  <span className="block h-full rounded-full bg-green-500" style={{ width: `${Math.max(4, pct)}%` }} />
                </span>
              )}
            </li>
          );
        })}
      </ul>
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
