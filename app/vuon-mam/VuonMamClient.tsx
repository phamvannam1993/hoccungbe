'use client';

// Vườn của bé — trang chính Vườn Mầm: chủ đề đang học + đường 3 trò hôm nay + 8 góc chơi. Chưa biết lớp thì hiện màn chọn Mầm / Chồi / Lá.

import Link from 'next/link';
import { useState } from 'react';
import { speakText, unlockAudio } from '../components/edu/utils/speech';
import { BAI, chuDeTheoMa, chuDeTheoThang, GOC, LIEN_KET, LINH_VAT, LOP_MN, tenLopMN, troHomNay, type LopMN, type MaGoc } from '../lib/vuonMam';
import { hetGio, ngayCua, phutHomNay } from '../lib/vuonMamTienDo';
import { useBeVuonMam } from './_tro/useBeVuonMam';
import { CoChuMau, HinhVM } from './_tro/chung';

const MAU_NEN: Record<string, string> = {
  pink: 'var(--hue-pink-soft)', purple: 'var(--hue-purple-soft)', sky: 'var(--hue-sky-soft)',
  orange: 'var(--hue-orange-soft)', amber: 'var(--hue-amber-soft)', green: 'var(--hue-green-soft)',
};

function ChonLop({ onChon, goiY }: { onChon: (l: LopMN) => void; goiY: LopMN | null }) {
  return (
    <section className="rounded-[28px] border-2 bg-white p-5 sm:p-7" style={{ borderColor: 'var(--hue-purple-line)' }}>
      <div className="flex items-center gap-3">
        <HinhVM x={LINH_VAT} className="h-16 w-16 flex-none" />
        <p className="kid-display text-2xl font-black text-slate-800">Bé đang học lớp nào nhỉ?</p>
      </div>
      <p className="mt-2 text-sm font-semibold text-slate-500">Bố mẹ chọn giúp bé. Có thể đổi lại ở Hồ sơ bé hoặc Góc bố mẹ.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {LOP_MN.map((l) => (
          <button
            key={l.ma}
            type="button"
            onClick={() => { unlockAudio(); onChon(l.ma); }}
            className={`flex min-h-[88px] items-center gap-3 rounded-3xl border-4 bg-white p-3 text-left ${goiY === l.ma ? 'border-green-500' : 'border-slate-200'}`}
          >
            <HinhVM x={l.anh} className="h-16 w-16 flex-none rounded-2xl" />
            <span>
              <span className="kid-display block text-2xl font-black text-slate-800">{l.ten}</span>
              <span className="text-sm font-bold text-slate-500">{l.tuoi}{goiY === l.ma ? ' · gợi ý theo ngày sinh' : ''}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function VuonMamClient() {
  const { child, lop, tienDo, sanSang, chonLop } = useBeVuonMam();
  const [goc, setGoc] = useState<MaGoc | null>(null);
  const [doiLop, setDoiLop] = useState(false);

  if (!sanSang || !tienDo) return <div className="h-64 animate-pulse rounded-[28px] bg-white/70" aria-label="Đang tải Vườn Mầm" />;
  if (!lop || doiLop) return <ChonLop goiY={lop} onChon={(l) => { chonLop(l); setDoiLop(false); }} />;

  const chuDe = chuDeTheoMa(tienDo.chuDe) ?? chuDeTheoThang();
  const homNay = troHomNay(lop, new Date(), tienDo.chuDe);
  const daXongHomNay = new Set(tienDo.nhatKy.filter((x) => x.ngay === ngayCua()).map((x) => x.ma));
  const tiep = homNay.find((b) => !daXongHomNay.has(b.ma));
  const ten = child?.nickname || child?.fullName?.split(' ').pop() || 'bé';
  const loiChao = tiep ? `Chào ${ten}! Hôm nay mình chơi ${homNay.length} trò nhé!` : `${ten} chơi xong hết trò hôm nay rồi. Giỏi quá! Nghỉ mắt một chút nhé.`;
  const baiGoc = goc ? BAI.filter((b) => b.goc === goc && b.lop.includes(lop)) : [];
  const lkGoc = goc ? LIEN_KET.filter((x) => x.goc === goc && x.lop.includes(lop)) : [];
  const het = hetGio(tienDo);

  return (
    <div className="grid gap-5">
      <section className="rounded-[28px] p-5 sm:p-7" style={{ background: 'linear-gradient(180deg,#eaf6ff 0%,#eefbf2 70%,#dcfce7 100%)' }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={() => { unlockAudio(); speakText(loiChao); }} className="flex items-center gap-3 text-left" aria-label="Nghe lời chào">
            <HinhVM x={LINH_VAT} className="h-16 w-16 flex-none" />
            <span className="kid-display rounded-3xl border-2 border-slate-200 bg-white px-4 py-2 text-lg font-black text-slate-800 sm:text-xl">{loiChao}</span>
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/vuon-mam/bo-me#chu-de" className="kid-display rounded-full bg-amber-100 px-3 py-1.5 text-sm font-black text-amber-800" title="Bố mẹ đổi chủ đề ở Góc bố mẹ">
              Chủ đề: {chuDe.ten}
            </Link>
            <span className="kid-display rounded-full bg-white px-3 py-1.5 text-sm font-black text-slate-600">{tenLopMN(lop)}</span>
            <button type="button" onClick={() => setDoiLop(true)} className="text-sm font-bold text-slate-500 underline">Đổi lớp</button>
          </div>
        </div>

        {het ? (
          <p className="kid-display mt-5 rounded-3xl bg-white p-5 text-center text-xl font-black text-slate-700">
            Hôm nay bé chơi đủ {tienDo.gioiHanPhut} phút rồi. Mai mình chơi tiếp nhé!
          </p>
        ) : (
          <ol className="mt-6 grid grid-cols-3 gap-3" aria-label="Ba trò hôm nay">
            {homNay.map((b, k) => {
              const xong = daXongHomNay.has(b.ma);
              const dang = b === tiep;
              return (
                <li key={b.ma}>
                  <Link
                    href={`/vuon-mam/choi?bai=${b.ma}`}
                    onClick={() => unlockAudio()}
                    className={`flex flex-col items-center gap-2 rounded-3xl bg-white p-3 text-center shadow-[0_4px_0_#0f172a1a] ${dang ? 'outline outline-4 outline-pink-300' : ''}`}
                  >
                    <span className="relative grid h-20 w-20 place-items-center overflow-hidden rounded-full" style={{ background: xong ? 'var(--hue-green-soft)' : dang ? 'var(--hue-pink-soft)' : 'var(--surface-muted)' }}>
                      <HinhVM x={b.anh} className="h-14 w-14" />
                      {xong && <HinhVM x="/icons/05_nut_dau_tich.png" className="absolute bottom-0 right-0 h-8 w-8" alt="Đã xong" />}
                    </span>
                    <span className="kid-display text-sm font-black text-slate-700 sm:text-base">{k + 1}. <CoChuMau text={b.ten} /></span>
                  </Link>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <section aria-label="Các góc chơi">
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {GOC.map((g) => (
            <button
              key={g.ma}
              type="button"
              onClick={() => { unlockAudio(); speakText(`Góc ${g.ten}`); setGoc(goc === g.ma ? null : g.ma); }}
              aria-pressed={goc === g.ma}
              className={`flex min-h-[96px] flex-col items-center justify-center gap-1 rounded-3xl border-4 p-1.5 ${goc === g.ma ? 'border-slate-700' : 'border-transparent'}`}
              style={{ background: MAU_NEN[g.mau] }}
            >
              <HinhVM x={g.anh} className="h-11 w-11 sm:h-12 sm:w-12" />
              <span className="kid-display text-center text-xs font-black leading-tight text-slate-700 sm:text-sm">{g.ten}</span>
            </button>
          ))}
        </div>

        {goc && (
          <div className="mt-4 grid gap-3 rounded-[28px] border-2 border-slate-200 bg-white p-4 sm:grid-cols-2">
            {baiGoc.map((b) => (
              <Link key={b.ma} href={`/vuon-mam/choi?bai=${b.ma}`} onClick={() => unlockAudio()} className="flex min-h-[72px] items-center gap-3 rounded-2xl bg-slate-50 p-3 hover:bg-slate-100">
                <HinhVM x={b.anh} className="h-12 w-12 flex-none" />
                <span className="min-w-0">
                  <span className="kid-display block text-lg font-black text-slate-800"><CoChuMau text={b.ten} /></span>
                  <span className="text-xs font-bold text-slate-500">{tienDo.xong[b.ma] ? `Đã chơi ${tienDo.xong[b.ma]} lần` : 'Chưa chơi'}</span>
                </span>
              </Link>
            ))}
            {lkGoc.map((x) => (
              <Link key={x.href} href={x.href} className="flex min-h-[72px] items-center gap-3 rounded-2xl bg-slate-50 p-3 hover:bg-slate-100">
                <HinhVM x={x.anh} className="h-12 w-12 flex-none" />
                <span className="min-w-0">
                  <span className="kid-display block text-lg font-black text-slate-800">{x.ten}</span>
                  <span className="text-xs font-bold text-slate-500">{x.moTa}</span>
                </span>
              </Link>
            ))}
            {baiGoc.length + lkGoc.length === 0 && <p className="text-sm font-bold text-slate-500">Góc này đang trồng thêm trò cho {tenLopMN(lop)}.</p>}
          </div>
        )}
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        <Link href="/vuon-mam/sticker" className="flex min-h-[80px] items-center gap-3 rounded-[24px] p-4" style={{ background: 'var(--hue-pink-soft)' }}>
          <HinhVM x="/icons/09_hop_qua_xanh.png" className="h-12 w-12 flex-none" />
          <span>
            <span className="kid-display block text-xl font-black text-slate-800">Sổ sticker</span>
            <span className="text-sm font-bold text-slate-500">{tienDo.sticker.length} sticker · mỗi trò mới tặng một sticker</span>
          </span>
        </Link>
        <Link href="/vuon-mam/bo-me" className="flex min-h-[80px] items-center gap-3 rounded-[24px] bg-white p-4 ring-2 ring-slate-200">
          <HinhVM x="/icons/khao_sat/09_heart_notice.webp" className="h-12 w-12 flex-none" />
          <span>
            <span className="kid-display block text-xl font-black text-slate-800">Góc bố mẹ</span>
            <span className="text-sm font-bold text-slate-500">Hôm nay {phutHomNay(tienDo)} phút · báo cáo, giới hạn thời gian</span>
          </span>
        </Link>
      </div>
    </div>
  );
}
