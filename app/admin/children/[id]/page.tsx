'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, CheckCircle2, Clock3, Flame, Info, ListChecks, Medal, Target } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { gio, loiApi } from '../../lib/hoat-dong';
import { type ChiTietBe, type LuotHoc, Avatar, Nhan, OSo, lucNgan, nhanXetBe, nutPhu, so, the, thapPhan, thoiLuong } from '../../lib/nguoi-dung';

const THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

/** Màu ô lịch theo số lần có hoạt động trong ngày (mỗi lần cách nhau ≥ 5 phút). */
function mauO(n: number | null) {
  if (n == null) return 'border border-dashed border-[#d6e7ef] bg-transparent';
  if (n === 0) return 'bg-[#e3eef3]';
  if (n === 1) return 'bg-[#9fd6ea]';
  if (n <= 3) return 'bg-[#1ea3cf]';
  return 'bg-[#0a5670]';
}

function mauDiem(pt: number | null) {
  if (pt == null) return 'text-[#13323f]';
  if (pt >= 80) return 'text-emerald-700';
  if (pt >= 50) return 'text-[#7a5300]';
  return 'text-[#a33f06]';
}

/** Hoạt động của một bé: số liệu tuần, lịch 8 tuần, theo môn, dạng còn yếu, lượt làm gần đây. */
export default function ChildDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [d, setD] = useState<ChiTietBe | null>(null);
  const [error, setError] = useState('');
  const [tatCa, setTatCa] = useState<LuotHoc[] | null>(null);

  useEffect(() => {
    apiFetch<ChiTietBe>(`/admin/hoat-dong/be/${id}`)
      .then(setD)
      .catch((e) => setError(loiApi(e)));
  }, [id]);

  if (error) return <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-600">{error}</div>;
  if (!d)
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#1ea3cf] border-t-transparent" />
      </div>
    );

  const { be, kpi } = d;
  const ten = be.nickname || be.fullName;
  const chenh = kpi.giayTuanNay - kpi.giayTuanTruoc;
  const soNgayHoc = d.lich.filter((x) => (x.soLan ?? 0) > 0).length;
  const luot = tatCa ?? d.ganDay;
  const nhanXet = nhanXetBe(d);
  const xemTatCa = () =>
    apiFetch<LuotHoc[]>(`/admin/hoat-dong/be/${id}/luot`)
      .then(setTatCa)
      .catch(() => {});

  return (
    <div className="space-y-6">
      {be.phuHuynh ? (
        <Link href={`/admin/users/${be.phuHuynh.id}`} className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-extrabold text-[#0f6f8f] hover:underline">
          <ArrowLeft size={16} /> {be.phuHuynh.fullName || 'Phụ huynh'}
        </Link>
      ) : (
        <Link href="/admin/children" className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-extrabold text-[#0f6f8f] hover:underline">
          <ArrowLeft size={16} /> Hoạt động của bé
        </Link>
      )}

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar ten={ten} id={be.id} lon />
          <div>
            <h1 className="text-[30px] font-black leading-tight text-[#0a5670]">{[ten, be.age ? `${be.age} tuổi` : '', be.lop ? `lớp ${be.lop}` : ''].filter(Boolean).join(' · ')}</h1>
            <p className="mt-1 text-[15px] font-semibold text-[#4a6572]">
              {[
                ten !== be.fullName ? be.fullName : '',
                be.mucTieu ? `Mục tiêu: ${be.mucTieu}` : '',
                be.batDauHoc ? `Bắt đầu học ${new Date(be.batDauHoc).toLocaleDateString('vi-VN')}` : 'Chưa thấy học',
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
        </div>
        {be.phuHuynh && (
          <Link href={`/admin/users/${be.phuHuynh.id}`} className={nutPhu}>
            Xem cả nhà →
          </Link>
        )}
      </div>

      <section aria-label="Nhận xét nhanh" className={`${the} flex flex-col gap-2 p-4 sm:flex-row sm:flex-wrap sm:items-center`}>
        <h2 className="mr-2 text-sm font-black uppercase tracking-[.06em] text-[#4a6572]">Nhận xét nhanh</h2>
        {nhanXet.map((x) => (
          <span
            key={x.chu}
            className={`inline-flex items-start gap-1.5 rounded-xl px-3 py-1.5 text-sm font-bold ${
              x.mau === 'tot' ? 'bg-emerald-50 text-emerald-800' : x.mau === 'chu-y' ? 'bg-[#fff1e6] text-[#a33f06]' : 'bg-[#eef6fa] text-[#0a5670]'
            }`}
          >
            {x.mau === 'tot' ? (
              <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
            ) : x.mau === 'chu-y' ? (
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
            ) : (
              <Info size={16} className="mt-0.5 shrink-0" />
            )}
            {x.chu}
          </span>
        ))}
      </section>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <OSo
          icon={<Clock3 size={17} />}
          nhan="Thời gian học tuần này"
          gt={kpi.giayTuanNay ? thoiLuong(kpi.giayTuanNay) : '0'}
          phu={chenh === 0 ? 'bằng tuần trước' : `${chenh > 0 ? '+' : '−'}${thoiLuong(Math.abs(chenh))} so tuần trước`}
        />
        <OSo icon={<ListChecks size={17} />} nhan="Lượt làm bài 7 ngày" gt={so(kpi.luot7)} phu={`${so(kpi.de7)} đề thi · ${so(kpi.bai7)} bài học`} />
        <OSo icon={<Target size={17} />} nhan="Điểm trung bình" gt={thapPhan(kpi.diemTB30)} phu="thang 10 · 30 ngày" />
        <OSo icon={<Flame size={17} />} nhan="Chuỗi ngày học" gt={`${so(kpi.chuoi)} ngày`} phu={`dài nhất ${so(kpi.chuoiDaiNhat)} ngày`} />
        <OSo icon={<Medal size={17} />} nhan="Huy hiệu" gt={so(kpi.huyHieu)} phu={kpi.huyHieuMoi ? `mới: ${kpi.huyHieuMoi}` : 'chưa có'} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <section aria-label="Lịch học 8 tuần" className={`${the} p-5`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-black text-[#0a5670]">Lịch học 8 tuần gần đây</h2>
            <span className="text-xs font-semibold text-[#4a6572]">mỗi ô là một ngày · đậm = học nhiều lần</span>
          </div>
          <div className="mt-4 grid grid-cols-[repeat(7,minmax(0,1fr))] gap-1.5 max-w-[300px]">
            {THU.map((t) => (
              <span key={t} aria-hidden="true" className="text-center text-xs font-extrabold text-[#4a6572]">
                {t}
              </span>
            ))}
          </div>
          <div role="img" aria-label={`${ten} học ${soNgayHoc} trên 56 ngày gần đây`} className="mt-1.5 grid grid-cols-[repeat(7,minmax(0,1fr))] gap-1.5 max-w-[300px]">
            {d.lich.map((x) => (
              <span
                key={x.ngay}
                title={`${new Date(x.ngay).toLocaleDateString('vi-VN')}${x.soLan == null ? '' : x.soLan ? ` · ${x.soLan} lần` : ' · không học'}`}
                className={`aspect-square rounded-md ${mauO(x.soLan)}`}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#4a6572]">
            <span>Học {soNgayHoc}/56 ngày</span>
            <span className="ml-auto">ít</span>
            {[0, 1, 2, 4].map((n) => (
              <span key={n} aria-hidden="true" className={`h-3 w-3 rounded-[3px] ${mauO(n)}`} />
            ))}
            <span>nhiều</span>
          </div>
        </section>

        <section aria-label="Theo môn" className={`${the} p-5`}>
          <h2 className="text-lg font-black text-[#0a5670]">Theo môn (30 ngày)</h2>
          <div className="mt-4 space-y-4">
            {d.theoMon.map((m) => (
              <div key={m.mon}>
                <div className="flex justify-between text-sm font-extrabold text-[#13323f]">
                  <span>{m.mon}</span>
                  <span className="text-[#4a6572]">
                    {so(m.luot)} lượt · đúng {m.phanTram}%
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#e3eef3]">
                  <div className="h-full rounded-full bg-[#1ea3cf]" style={{ width: `${Math.min(100, m.phanTram)}%` }} />
                </div>
              </div>
            ))}
            {!d.theoMon.length && <p className="text-sm font-semibold text-slate-400">30 ngày qua chưa làm bài nào.</p>}
          </div>
          <div className="mt-5 rounded-xl border border-[#f3c9b0] bg-[#fffaf6] p-4">
            <div className="text-sm font-black text-[#a33f06]">Dạng còn yếu</div>
            {d.dangYeu.length ? (
              <ul className="mt-1.5 space-y-1 text-sm font-semibold text-[#13323f]">
                {d.dangYeu.map((x) => (
                  <li key={x.ten}>
                    {x.ten} — <strong className="font-black text-[#a33f06]">{x.phanTram}%</strong> ô đúng
                    <span className="text-[#4a6572]"> · {x.luot} lượt</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm font-semibold text-[#4a6572]">Chưa đủ lượt làm đề thi để xác định (cần làm đề trên web sau khi cập nhật).</p>
            )}
          </div>
        </section>
      </div>

      <section aria-label="Lượt làm bài gần đây" className={`${the} overflow-hidden`}>
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-5">
          <h2 className="text-lg font-black text-[#0a5670]">{tatCa ? 'Tất cả lượt làm bài' : 'Lượt làm bài gần đây'}</h2>
          {!tatCa && kpi.tongLuot > d.ganDay.length && (
            <button type="button" onClick={xemTatCa} className="min-h-[40px] rounded-lg px-3 text-sm font-extrabold text-[#0f6f8f] hover:bg-[#eef6fa]">
              Xem tất cả {so(kpi.tongLuot)} lượt
            </button>
          )}
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-[#d6e7ef] bg-[#f6fbfd] text-left text-xs font-extrabold uppercase tracking-[.04em] text-[#4a6572]">
                <th scope="col" className="px-5 py-2.5">
                  Lúc
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Bài
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Điểm
                </th>
                <th scope="col" className="px-3 py-2.5">
                  Thời gian
                </th>
                <th scope="col" className="px-5 py-2.5">
                  Sai ở
                </th>
              </tr>
            </thead>
            <tbody>
              {luot.map((x) => (
                <tr key={`${x.loai}${x.id}`} className="border-b border-[#e6f0f5] last:border-0 hover:bg-[#f3f9fc]">
                  <td className="whitespace-nowrap px-5 py-3 font-semibold text-[#4a6572]" title={gio(x.luc)}>
                    {lucNgan(x.luc)}
                  </td>
                  <th scope="row" className="px-3 py-3 text-left font-extrabold text-[#13323f]">
                    <span className="mr-2">{x.loai === 'de' ? <Nhan mau="xanh">Đề thi</Nhan> : <Nhan mau="xam">Bài học</Nhan>}</span>
                    {x.duongDan ? (
                      <a href={x.duongDan} target="_blank" rel="noreferrer" className="hover:text-[#0f6f8f] hover:underline">
                        {x.tieuDe}
                      </a>
                    ) : (
                      x.tieuDe
                    )}
                    <span className="ml-1 text-xs font-semibold text-slate-400">· {x.mon}</span>
                  </th>
                  <td className={`whitespace-nowrap px-3 py-3 font-black ${mauDiem(x.phanTram)}`}>{x.diem}</td>
                  <td className="whitespace-nowrap px-3 py-3">{thoiLuong(x.giay)}</td>
                  <td className="px-5 py-3 font-semibold text-[#a33f06]">{x.sai.length ? x.sai.join(', ') : <span className="text-slate-400">—</span>}</td>
                </tr>
              ))}
              {!luot.length && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center font-semibold text-slate-400">
                    Chưa có lượt làm bài nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
