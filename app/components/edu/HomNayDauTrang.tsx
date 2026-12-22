'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { childStreak, dailyPlan, getCurrentChildId, lessonHref, listChildren, setCurrentChildId, type Child, type PlanKind, type PlanTask } from '../../lib/childData';
import { getStarState, STARS_EVENT } from '../../lib/stars';
import { CONG_TRINH } from '../../lang-cua-be/LangCuaBeClient';

// "Hôm nay" đứng đầu trang chủ cho bé ĐÃ có hồ sơ: bé mở web là thấy ngay 3 việc, sao, chuỗi ngày, làng sắp mọc gì.
// Khách / chưa có bé: không vẽ gì (máy chủ cũng không vẽ → không lệch hydrate); phần giới thiệu bên dưới giữ nguyên cho SEO.
// Banner giữ nguyên (yêu cầu 20/11/2026) nên khối này đặt ngay SAU banner.

const LOAI: Record<PlanKind, { nhan: string; icon: string; nen: string }> = {
  review_wrong: { nhan: 'Ôn câu sai', icon: '05_target_red', nen: 'bg-rose-50' },
  current: { nhan: 'Bài đang học', icon: '06_book_open_blue', nen: 'bg-blue-50' },
  review_old: { nhan: 'Nhắc lại', icon: '07_refresh_green', nen: 'bg-emerald-50' },
  challenge: { nhan: 'Thử thách', icon: '08_gamepad_orange', nen: 'bg-amber-50' },
};

const tenBai = (t: PlanTask) => (t.lessonTitle ?? `Bài #${t.lessonId}`).replace(/^Bài\s*\d+:\s*/i, '').trim();
const hrefViec = (t: PlanTask) => (t.kind === 'review_wrong' ? `${lessonHref(t)}?review=wrong` : lessonHref(t));

export default function HomNayDauTrang() {
  const [be, setBe] = useState<Child | null>(null);
  const [viec, setViec] = useState<PlanTask[]>([]);
  const [chuoi, setChuoi] = useState(0);
  const [sao, setSao] = useState({ balance: 0, earned: 0 });

  useEffect(() => {
    let alive = true;
    let id = getCurrentChildId();
    const napSao = () => {
      if (!id) return;
      const s = getStarState(id);
      setSao({ balance: s.balance, earned: s.earned });
    };
    (async () => {
      try {
        const ds = await listChildren();
        if (!ds.some((k) => k.id === id) && ds[0]) {
          id = ds[0].id;
          setCurrentChildId(id);
        }
        const c = ds.find((k) => k.id === id);
        if (!alive || !c) return;
        setBe(c);
        napSao();
        const [s, p] = await Promise.all([childStreak(c.id).catch(() => null), dailyPlan(c.id).catch(() => [] as PlanTask[])]);
        if (!alive) return;
        setChuoi(s?.currentStreak ?? 0);
        setViec(p.slice(0, 3));
      } catch {
        /* chưa đăng nhập / lỗi mạng: không hiện khối */
      }
    })();
    window.addEventListener(STARS_EVENT, napSao);
    return () => {
      alive = false;
      window.removeEventListener(STARS_EVENT, napSao);
    };
  }, []);

  if (!be) return null;

  const ten = be.nickname || be.fullName || 'bé';
  const xong = viec.filter((v) => v.status === 'done').length;
  const tiep = CONG_TRINH.find((c) => sao.earned < c.can);
  const truoc = [...CONG_TRINH].reverse().find((c) => sao.earned >= c.can);
  const phanTram = tiep ? Math.round(((sao.earned - (truoc?.can ?? 0)) / (tiep.can - (truoc?.can ?? 0))) * 100) : 100;
  const viecDau = viec.find((v) => v.status !== 'done');

  return (
    <section aria-labelledby="hom-nay-dau" className="mx-auto w-full max-w-[1200px] px-4 pt-4 sm:px-6">
      <div className="overflow-hidden rounded-[28px] border-2 border-orange-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-4 shadow-sm sm:p-5">
        <div className="flex items-center gap-3">
          <img src="/icons/06_ho_con_doc_sach.png" alt="" className="h-16 w-16 shrink-0 object-contain sm:h-20 sm:w-20" />
          <div className="min-w-0 flex-1">
            <h2 id="hom-nay-dau" className="kid-display text-xl font-black text-slate-900 sm:text-2xl">
              Chào {ten}!
            </h2>
            <p className="text-sm font-bold text-slate-600">{viec.length ? (xong >= viec.length ? 'Xong hết việc hôm nay rồi, giỏi quá!' : `Hôm nay con làm ${viec.length} việc nhỏ nhé · xong ${xong}/${viec.length}`) : 'Học một bài để Hổ Con xếp việc cho con nhé.'}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="kid-display flex items-center gap-1 rounded-xl border border-amber-200 bg-white px-2.5 py-1 text-sm font-black text-amber-800">
              <img src="/icons/11_ngoi_sao_lon.png" alt="" className="h-5 w-5" /> {sao.balance} sao
            </span>
            {chuoi > 0 && (
              <span className="flex items-center gap-1 rounded-xl bg-orange-100 px-2.5 py-1 text-xs font-black text-orange-700">
                <img src="/icons/hom-nay/04_fire_streak_orange.webp" alt="" className="h-4 w-4" /> {chuoi} ngày liền
              </span>
            )}
          </div>
        </div>

        {viec.length > 0 && (
          <ol className="mt-4 grid gap-2 sm:grid-cols-3">
            {viec.map((v, i) => {
              const l = LOAI[v.kind];
              const daXong = v.status === 'done';
              return (
                <li key={v.id ?? `${v.lessonId}-${i}`}>
                  <Link href={hrefViec(v)} className={`flex h-full items-center gap-3 rounded-2xl ${l.nen} p-3 ring-1 ring-black/5 hover:ring-orange-300 ${daXong ? 'opacity-60' : ''}`}>
                    <img src={`/icons/hom-nay/${l.icon}.webp`} alt="" className="h-10 w-10 shrink-0 object-contain" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-black uppercase tracking-wide text-slate-500">
                        {i + 1}. {l.nhan}
                      </span>
                      <span className="line-clamp-2 text-sm font-bold text-slate-800">{tenBai(v)}</span>
                    </span>
                    {daXong && <img src="/icons/05_nut_dau_tich.png" alt="Đã xong" className="h-7 w-7 shrink-0" />}
                  </Link>
                </li>
              );
            })}
          </ol>
        )}

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href="/lang-cua-be" className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-white/80 p-3 ring-1 ring-green-200 hover:ring-green-400">
            <img src="/icons/01_trang_chu.png" alt="" className="h-10 w-10 shrink-0 object-contain" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-black text-green-800">{tiep ? `Còn ${tiep.can - sao.earned} sao nữa là ${tiep.ten} mọc lên` : 'Làng của con đã xây xong!'}</span>
              <span className="mt-1 block h-2.5 overflow-hidden rounded-full bg-green-100" aria-hidden>
                <span className="block h-full rounded-full bg-green-500" style={{ width: `${Math.max(4, phanTram)}%` }} />
              </span>
            </span>
          </Link>
          <Link
            href={viecDau ? hrefViec(viecDau) : '/hoc-hom-nay'}
            className="kid-display shrink-0 rounded-full bg-orange-500 px-6 py-3 text-center text-base font-black text-white shadow-[0_3px_0_#c2410c] hover:bg-orange-600"
          >
            {xong > 0 ? 'Làm tiếp →' : 'Bắt đầu →'}
          </Link>
        </div>
      </div>
    </section>
  );
}
