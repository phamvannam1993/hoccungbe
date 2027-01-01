'use client';

// Danh sách đề /thi-lop-1 chia tab hai tầng: tab môn (Toán / Tiếng Việt / Tiếng Anh) → tab từng bộ đề (Cuối học kì 1, Ôn tập, Giữa kì…).
// Mỗi lúc chỉ hiện MỘT bộ: lưới ô "Đề 1 … Đề 30" + một dòng dẫn tới gói in của bộ đó.
// Bộ đang ẩn vẫn nằm trong HTML (thuộc tính hidden) — máy tìm kiếm vẫn thấy đủ link mọi đề.

import Link from 'next/link';
import { useState } from 'react';
import UpsellLink from '../components/upsell/UpsellLink';
import InBoAdmin from './InBoAdmin';

export type BoDe = {
  key: string;
  mon: 'toan' | 'tieng-viet' | 'tieng-anh';
  /** Tên đầy đủ (tiêu đề khung) và tên ngắn trên tab */
  title: string;
  tab: string;
  icon: string;
  desc: string;
  items: { slug: string; nhan: string; title: string }[];
  goi?: { slug: string; title: string; gia: string };
};

const MON = [
  { ma: 'toan', ten: 'Toán', icon: '🔢' },
  { ma: 'tieng-viet', ten: 'Tiếng Việt', icon: '📖' },
  { ma: 'tieng-anh', ten: 'Tiếng Anh', icon: '🌍' },
] as const;

/** `base`: đường dẫn khu đề (vd. /thi-lop-2); `spot`: mã chỗ đặt quảng cáo gói in (thống kê). */
export default function DanhSachDe({ bo, base = '/thi-lop-1', spot = 'thi-lop-1-hub' }: { bo: BoDe[]; base?: string; spot?: string }) {
  const [mon, setMon] = useState<BoDe['mon']>('toan');
  // Bộ đang mở của từng môn (mặc định bộ đầu tiên)
  const [moBo, setMoBo] = useState<Record<string, string>>({});
  const cuaMon = (m: string) => bo.filter((b) => b.mon === m);
  const boMo = (m: string) => moBo[m] ?? cuaMon(m)[0]?.key;
  const cacMon = MON.filter((m) => cuaMon(m.ma).length);

  return (
    <div>
      {/* Chỉ một môn (lớp 3–5 chỉ có Toán) thì không cần tab môn */}
      <div className="mb-3 flex gap-2" role="tablist" aria-label="Chọn môn" hidden={cacMon.length < 2}>
        {cacMon.map((m) => {
          const so = cuaMon(m.ma).reduce((s, b) => s + b.items.length, 0);
          const on = mon === m.ma;
          return (
            <button
              key={m.ma}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setMon(m.ma)}
              className={`kid-display flex-1 rounded-full px-4 py-2.5 text-base font-black transition ${on ? 'text-white shadow-md' : 'bg-white text-purple-700 ring-2 ring-purple-100'}`}
              style={on ? { background: 'linear-gradient(135deg, #FF6B9D, #A06CD5)' } : undefined}
            >
              {m.icon} {m.ten} <span className={`ml-1 text-sm ${on ? 'text-white/85' : 'text-purple-400'}`}>{so} đề</span>
            </button>
          );
        })}
      </div>

      {cacMon.map((m) => (
        <div key={m.ma} role="tabpanel" hidden={cacMon.length > 1 && mon !== m.ma}>
          {/* Tab từng bộ: một hàng, điện thoại vuốt ngang */}
          <div className="-mx-4 mb-3 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label={`Các bộ đề ${m.ten}`}>
            <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
              {cuaMon(m.ma).map((b) => {
                const on = boMo(m.ma) === b.key;
                return (
                  <button
                    key={b.key}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setMoBo((x) => ({ ...x, [m.ma]: b.key }))}
                    className={`whitespace-nowrap rounded-full border-2 px-3.5 py-1.5 text-sm font-black transition ${on ? 'border-purple-600 bg-purple-600 text-white' : 'border-purple-100 bg-white text-purple-700 hover:border-purple-300'}`}
                  >
                    {b.icon} {b.tab} <span className={on ? 'text-white/80' : 'text-purple-400'}>({b.items.length})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {cuaMon(m.ma).map((b) => (
            <section
              key={b.key}
              role="tabpanel"
              hidden={boMo(m.ma) !== b.key}
              aria-labelledby={`bo-${b.key}`}
              className="rounded-[28px] border-4 border-purple-100 bg-white p-4 sm:p-5"
              style={{ boxShadow: '0 6px 20px rgba(160,108,213,0.10)' }}
            >
              <h2 id={`bo-${b.key}`} className="kid-display text-lg font-black leading-snug text-purple-800">
                {b.title}
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">{b.desc}</p>
              <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(4.6rem,1fr))] gap-2">
                {b.items.map((e) => (
                  <li key={e.slug}>
                    <Link
                      href={`${base}/${e.slug}`}
                      title={e.title}
                      className="flex min-h-[44px] items-center justify-center rounded-2xl border-2 border-purple-100 bg-purple-50/40 px-1.5 py-2 text-center text-sm font-black leading-tight text-slate-700 transition hover:-translate-y-0.5 hover:border-pink-300 hover:bg-pink-50 hover:text-pink-600"
                    >
                      {e.nhan}
                    </Link>
                  </li>
                ))}
              </ul>
              <InBoAdmin base={base} slugs={b.items.map((e) => e.slug)} ten={b.title} />
              {b.goi ? (
                <UpsellLink spot={spot} href={`/goi-tai-lieu/${b.goi.slug}`} className="mt-3 flex items-center gap-2 rounded-2xl bg-amber-50 px-3 py-2 text-sm font-bold text-amber-800 hover:bg-amber-100">
                  <span aria-hidden>🖨️</span>
                  <span className="min-w-0 flex-1">In bộ này kèm đáp án — {b.goi.title}</span>
                  <span className="shrink-0 font-black">{b.goi.gia} →</span>
                </UpsellLink>
              ) : null}
            </section>
          ))}
        </div>
      ))}
    </div>
  );
}
