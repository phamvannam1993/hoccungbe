'use client';

/* Trang bảng xếp hạng đầy đủ: chọn lớp, môn, kỳ → bục top 3 + bảng top 20 + thanh "hạng của con". */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getCurrentChildId } from '../lib/childData';
import { dinhDiem, layXepHang, TEN_KY, type BangXepHang, type DongXepHang, type KyXepHang } from '../lib/thiDau';
import { AnhBe } from '../components/thi-dau/BangXepHangKhoa';
import { ghepSlug, LOP, MON, tenKhoa } from '../components/thi-dau/chonKhoa';

const BUC = [
  { hang: 2, cao: 'h-20', nen: '#eef2f7', mau: '#64748b' },
  { hang: 1, cao: 'h-28', nen: '#fff7d6', mau: '#ca8a04' },
  { hang: 3, cao: 'h-14', nen: '#fdeee2', mau: '#b45309' },
];

const dinhGio = (giay: number) => {
  if (!giay) return '—';
  const h = Math.floor(giay / 3600);
  const m = Math.round((giay % 3600) / 60);
  return h ? `${h} giờ ${m} phút` : `${Math.max(1, m)} phút`;
};

function Chip({ on, children, onClick, id }: { on: boolean; children: React.ReactNode; onClick: () => void; id: string }) {
  return (
    <button
      id={id}
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className="rounded-full border-2 px-3.5 py-1.5 text-sm font-black transition"
      style={on ? { background: '#7c4dff', borderColor: '#7c4dff', color: '#fff' } : { background: '#fff', borderColor: '#e2d4fb', color: '#5b21b6' }}
    >
      {children}
    </button>
  );
}

export default function XepHangClient({ monDau, lopDau }: { monDau: string; lopDau: number }) {
  const [mon, setMon] = useState(monDau);
  const [lop, setLop] = useState(lopDau);
  const [ky, setKy] = useState<KyXepHang>('tuan');
  const slug = ghepSlug(mon, lop);
  const khoaXem = `${slug}|${ky}`;
  // Kết quả gắn với khoá + kỳ đã tải; đổi lựa chọn thì kết quả cũ tự thành "đang tải" (không setState trong effect).
  const [ketQua, setKetQua] = useState<{ khoa: string; bang: BangXepHang | null; loi: string }>({ khoa: '', bang: null, loi: '' });
  const bang = ketQua.khoa === khoaXem ? ketQua.bang : null;
  const loi = ketQua.khoa === khoaXem ? ketQua.loi : '';

  useEffect(() => {
    let huy = false;
    layXepHang(slug, ky, getCurrentChildId(), 20)
      .then((b) => { if (!huy) setKetQua({ khoa: `${slug}|${ky}`, bang: b, loi: '' }); })
      .catch((e: Error) => { if (!huy) setKetQua({ khoa: `${slug}|${ky}`, bang: null, loi: e.message || 'Chưa tải được bảng xếp hạng' }); });
    return () => { huy = true; };
  }, [slug, ky]);

  useEffect(() => {
    // Giữ khoá đang xem trên địa chỉ để gửi được cho người khác.
    window.history.replaceState(null, '', `/xep-hang?khoa=${slug}`);
  }, [slug]);

  const top3 = bang?.items.filter((x) => x.hang <= 3).slice(0, 3) ?? [];
  const conLai = bang ? bang.items.slice(top3.length) : [];
  const theoHang = (h: number) => top3.find((x) => x.hang === h) ?? top3[h - 1];

  return (
    <div className="kid-bg min-h-screen">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-5 grid gap-5">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm">
          <Link href="/" className="font-bold kid-display text-purple-600">Trang chủ</Link>
          <span className="text-pink-500">›</span>
          <span className="font-black kid-display text-pink-500">Bảng xếp hạng</span>
        </nav>

        <header className="text-center grid gap-1">
          <h1 className="text-3xl sm:text-5xl font-black kid-display" style={{ background: 'linear-gradient(135deg, #FF9F45, #FF6B9D)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Bảng xếp hạng {tenKhoa(mon, lop)}
          </h1>
          <p className="text-sm text-slate-600">Điểm = tổng điểm các bài tập đã làm trong kỳ. Bằng điểm thì bạn làm nhanh hơn đứng trên. Chỉ hiện biệt danh.</p>
        </header>

        <div className="bg-white rounded-3xl border-4 border-violet-200 p-4 grid gap-3" style={{ boxShadow: '0 8px 30px rgba(124,77,255,0.12)' }}>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn lớp">
            {LOP.map((l) => <Chip key={l} id={`lop-${l}`} on={lop === l} onClick={() => setLop(l)}>Lớp {l}</Chip>)}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn môn">
            {MON.map((m) => <Chip key={m.id} id={`mon-${m.id}`} on={mon === m.id} onClick={() => setMon(m.id)}>{m.ten}</Chip>)}
          </div>
          <div className="flex flex-wrap gap-2 items-center" role="group" aria-label="Chọn kỳ">
            {(Object.keys(TEN_KY) as KyXepHang[]).map((k) => <Chip key={k} id={`ky-${k}`} on={ky === k} onClick={() => setKy(k)}>{TEN_KY[k]}</Chip>)}
            {ky === 'tuan' && <span className="text-xs text-slate-500">Bảng tuần mở lại mỗi sáng thứ Hai.</span>}
          </div>
        </div>

        <div className="bg-white rounded-3xl border-4 border-amber-200 overflow-hidden" style={{ boxShadow: '0 8px 30px rgba(255,159,69,0.15)' }}>
          {loi ? (
            <p className="p-8 text-center text-slate-500">{loi}</p>
          ) : !bang ? (
            <div className="p-6 grid gap-2" aria-hidden>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="h-12 rounded-2xl bg-slate-100 animate-pulse" />)}</div>
          ) : bang.items.length === 0 ? (
            <div className="p-8 text-center grid gap-3 justify-items-center">
              <p className="text-slate-600">{ky === 'tuan' ? 'Tuần này chưa bạn nào làm bài khoá này.' : 'Khoá này chưa có bạn nào làm bài.'} Làm một bài tập là con đứng đầu bảng!</p>
              <Link href={`/courses/${slug}`} className="kid-btn-3d text-sm text-white !px-6 !py-2.5" style={{ background: 'linear-gradient(135deg, #FF6B9D, #FF9F45)', boxShadow: '0 5px 0 #c0392b' }}>Vào học {tenKhoa(mon, lop)}</Link>
            </div>
          ) : (
            <>
              {top3.length > 0 && (
                <div className="grid grid-cols-3 gap-2 sm:gap-4 items-end px-3 sm:px-10 pt-6" aria-label="Ba bạn đứng đầu">
                  {BUC.map((b) => {
                    const d = theoHang(b.hang);
                    if (!d) return <div key={b.hang} />;
                    return (
                      <div key={b.hang} className="grid justify-items-center gap-1.5 text-center min-w-0">
                        <AnhBe ten={d.ten} url={d.avatarUrl} size={b.hang === 1 ? 68 : 54} />
                        <b className="max-w-full truncate text-sm font-black text-slate-800">{d.laToi ? `${d.ten} (con)` : d.ten}</b>
                        <span className="text-sm font-black kid-display tabular-nums" style={{ color: b.mau }}>{dinhDiem(d.diem)}</span>
                        <div className={`w-full ${b.cao} rounded-t-2xl grid place-items-center text-3xl font-black kid-display`} style={{ background: b.nen, color: b.mau }}>{d.hang}</div>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="overflow-x-auto px-3 pb-3">
                <table className="w-full min-w-[520px] border-collapse text-sm tabular-nums">
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wider text-slate-500">
                      <th className="p-2.5">Hạng</th><th className="p-2.5">Bé</th><th className="p-2.5 text-right">Bài tập</th><th className="p-2.5 text-right">Thời gian</th><th className="p-2.5 text-right">Điểm</th>
                    </tr>
                  </thead>
                  <tbody>
                    {conLai.map((d: DongXepHang) => (
                      <tr key={`${d.hang}-${d.ten}-${d.diem}`} className="border-t border-slate-100" style={d.laToi ? { background: '#e6f7f5' } : undefined}>
                        <td className="p-2.5 font-black text-slate-500">{d.hang}</td>
                        <td className="p-2.5"><span className="flex items-center gap-2.5 min-w-0"><AnhBe ten={d.ten} url={d.avatarUrl} size={32} /><span className="truncate font-bold text-slate-800">{d.laToi ? `${d.ten} (con)` : d.ten}</span></span></td>
                        <td className="p-2.5 text-right">{d.soBaiTap}</td>
                        <td className="p-2.5 text-right text-slate-500">{dinhGio(d.giay)}</td>
                        <td className="p-2.5 text-right font-black text-slate-800">{dinhDiem(d.diem)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="m-3 mt-0 rounded-2xl border-2 border-dashed border-teal-600 bg-teal-50 px-4 py-3 text-sm flex flex-wrap items-center gap-x-4 gap-y-1">
                {bang.toi ? (
                  <>
                    <b className="text-lg font-black kid-display text-teal-700">Con hạng {bang.toi.hang} / {bang.tong}</b>
                    <span>{dinhDiem(bang.toi.diem)} điểm · {bang.toi.soBaiTap} bài tập</span>
                    {bang.toi.banTren && <span className="font-bold text-teal-700">Còn {dinhDiem(bang.toi.conThieu)} điểm là vượt {bang.toi.banTren}</span>}
                  </>
                ) : (
                  <span className="text-slate-600">Con chưa có tên trên bảng {TEN_KY[ky].toLowerCase()}. <Link href={`/courses/${slug}`} className="font-black text-teal-700 underline">Làm bài tập {tenKhoa(mon, lop)}</Link> để lên bảng.</span>
                )}
              </div>
            </>
          )}
        </div>

        <Link href={`/thi-dau-1-1?khoa=${slug}`} className="justify-self-center kid-btn-3d text-base text-white !px-8 !py-3" style={{ background: 'linear-gradient(135deg, #7c4dff, #4ECDC4)', boxShadow: '0 6px 0 #5b21b6' }}>
          Vào Đấu trường {tenKhoa(mon, lop)}
        </Link>
      </div>
    </div>
  );
}
