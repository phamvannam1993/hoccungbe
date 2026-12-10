'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  SAO_CA_BANG, SAO_COT, cauDoc, cotTuDien, giaTri, khoaO, oKeTiep, viTriAn,
  type CheDoTD, type Dong, type PhepTD, type ViTriAn,
} from '../lib/bangCongTuDien';
import { getCurrentChildId } from '../lib/childData';
import { addStars } from '../lib/stars';
import { speakText, stopSpeaking, unlockAudio } from '../components/edu/utils/speech';
import { isImageUrl, useVocabImages } from '../components/edu/utils/vocabImages';
import PhaoAnMung from '../components/edu/PhaoAnMung';

// ✏️ Tự điền: bảng cộng / trừ trong 10 như tấm poster treo tường (9 cột màu), ô để trống.
// Bé tự học được, không cần người lớn ngồi cạnh:
//   - mỗi lúc chỉ MỘT ô sáng, phép đang làm hiện to ở khay số dưới bảng;
//   - bấm số trên khay (0…10), không phải gõ phím;
//   - đúng: ô xanh, tự sang ô kế; sai: ô lắc, hiện quả cam để đếm (không lộ đáp án);
//   - nút Nghe đọc phép ("ba cộng mấy bằng bảy") cho bé chưa đọc thạo;
//   - xong một cột: hổ con khen + sao; tiến độ lưu theo từng bé.

const MAU_COT = ['#fff7c9', '#ffd6e5', '#d9f2c6', '#fff0a8', '#d4f0f5', '#ead9ff', '#ffe2cf', '#ffd98a', '#e3f1ff'];
const MAU_SO = ['#e53950', '#3b82f6', '#22a06b', '#f59e0b', '#06b6d4', '#8b5cf6', '#f97316', '#ec4899', '#7c3aed'];
const HO_CON = '/icons/05_ho_con_sieu_nhan.png';

type So = { phep: PhepTD; cheDo: CheDoTD; xong: Record<string, 1>; thuong: string[] };
const SO_TRONG: So = { phep: 'cong', cheDo: 'kq', xong: {}, thuong: [] };
const khoaLuu = (childId: number) => `bhh_bang_cong_tu_dien_${childId || 0}`;

function docSo(childId: number): So {
  try {
    const x = JSON.parse(localStorage.getItem(khoaLuu(childId)) || 'null') as Partial<So> | null;
    return { ...SO_TRONG, ...(x ?? {}), xong: x?.xong ?? {}, thuong: x?.thuong ?? [] };
  } catch {
    return { ...SO_TRONG };
  }
}

type Dang = { cot: number; dong: number };
type Khen = { tieuDe: string; phu: string; sao: number } | null;

export default function TuDienBang() {
  const [childId, setChildId] = useState(0);
  const [so, setSo] = useState<So>(SO_TRONG);
  const [dang, setDang] = useState<Dang | null>(null);
  const [sai, setSai] = useState(0);
  const [lac, setLac] = useState(0);
  const [khen, setKhen] = useState<Khen>(null);
  const anh = useVocabImages();
  const cam = anh['am-van:cam'];
  const oRef = useRef<HTMLButtonElement | null>(null);

  // Đọc sổ của bé sau khi hydrate (server không có localStorage).
  useEffect(() => {
    const id = getCurrentChildId();
    const s = docSo(id);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChildId(id);
    setSo(s);
    if (s.cheDo !== 'xem') setDang(oKeTiep(s.phep, s.cheDo, s.xong, null));
  }, []);

  const ghi = useCallback((s: So) => {
    setSo(s);
    try { localStorage.setItem(khoaLuu(childId), JSON.stringify(s)); } catch { /* máy chặn lưu trữ thì thôi */ }
  }, [childId]);

  const cot = useMemo(() => cotTuDien(so.phep), [so.phep]);
  const tong = 54;
  const daXong = cot.reduce((n, c, i) => n + c.filter((_, j) => so.xong[khoaO(so.phep, so.cheDo, i, j)]).length, 0);
  const dong: Dong | null = dang ? cot[dang.cot]?.[dang.dong] ?? null : null;
  const an: ViTriAn = dang ? viTriAn(so.cheDo, dang.cot, dang.dong) : 'kq';

  useEffect(() => { oRef.current?.focus({ preventScroll: true }); }, [dang]);

  function chon(d: Dang, noi: boolean) {
    setDang(d);
    setSai(0);
    if (noi) {
      unlockAudio();
      stopSpeaking();
      const x = cot[d.cot][d.dong];
      speakText(cauDoc(x, viTriAn(so.cheDo, d.cot, d.dong)));
    }
  }

  function doiPhep(phep: PhepTD) {
    stopSpeaking();
    const s = { ...so, phep };
    ghi(s);
    setSai(0);
    setDang(s.cheDo === 'xem' ? null : oKeTiep(phep, s.cheDo, s.xong, null));
  }

  function doiCheDo(cheDo: CheDoTD) {
    stopSpeaking();
    const s = { ...so, cheDo };
    ghi(s);
    setSai(0);
    setDang(cheDo === 'xem' ? null : oKeTiep(s.phep, cheDo, s.xong, null));
  }

  function bamSo(v: number) {
    if (!dang || !dong || so.cheDo === 'xem') return;
    unlockAudio();
    if (v !== giaTri(dong, an)) {
      setSai((n) => n + 1);
      setLac((n) => n + 1);
      stopSpeaking();
      speakText(dong.phep === 'cong' ? 'Chưa đúng. Bé đếm quả cam nhé' : 'Chưa đúng. Bé đếm số cam còn lại nhé');
      return;
    }
    const xong = { ...so.xong, [khoaO(so.phep, so.cheDo, dang.cot, dang.dong)]: 1 as const };
    const thuong = [...so.thuong];
    const xongCot = cot[dang.cot].every((_, j) => xong[khoaO(so.phep, so.cheDo, dang.cot, j)]);
    const xongBang = cot.every((c, i) => c.every((_, j) => xong[khoaO(so.phep, so.cheDo, i, j)]));
    const mocCot = `${so.phep}-${so.cheDo}-cot${dang.cot}`;
    const mocBang = `${so.phep}-${so.cheDo}-bang`;
    let sao = 0;
    if (xongCot && !thuong.includes(mocCot)) { thuong.push(mocCot); sao += SAO_COT; }
    if (xongBang && !thuong.includes(mocBang)) { thuong.push(mocBang); sao += SAO_CA_BANG; }
    if (sao) addStars(childId, sao);
    ghi({ ...so, xong, thuong });
    stopSpeaking();
    if (xongBang) {
      setKhen({ tieuDe: 'Xong cả bảng!', phu: `Bé đã tự điền đúng hết bảng ${so.phep === 'cong' ? 'cộng' : 'trừ'}.`, sao });
      speakText('Giỏi quá! Bé đã điền xong cả bảng');
    } else if (xongCot) {
      setKhen({ tieuDe: 'Giỏi quá!', phu: `Bé điền xong cột ${so.phep === 'cong' ? 'cộng' : 'trừ'} ${dang.cot + 1}.`, sao });
      speakText('Giỏi quá! Xong một cột rồi');
    } else {
      speakText(`Đúng rồi. ${cauDoc(dong, 'kq').replace('bằng mấy', `bằng ${dong.kq}`)}`);
    }
    setSai(0);
    setDang(oKeTiep(so.phep, so.cheDo, xong, dang));
  }

  // Bàn phím máy tính: gõ 0–9 cũng được (10 bấm trên khay).
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (khen || !/^[0-9]$/.test(e.key)) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      bamSo(Number(e.key));
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  });

  function lamLai() {
    stopSpeaking();
    const xong = Object.fromEntries(Object.entries(so.xong).filter(([k]) => !k.startsWith(`${so.phep}-${so.cheDo}-`))) as Record<string, 1>;
    ghi({ ...so, xong });
    setDang(oKeTiep(so.phep, so.cheDo, xong, null));
  }

  const qua = (n: number, mo = false) =>
    Array.from({ length: n }, (_, i) =>
      isImageUrl(cam)
        // eslint-disable-next-line @next/next/no-img-element
        ? <img key={i} src={cam} alt="" className={`h-8 w-8 object-contain sm:h-9 sm:w-9 ${mo ? 'opacity-25' : ''}`} />
        : <span key={i} className={`inline-block h-7 w-7 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 shadow-inner ${mo ? 'opacity-25' : ''}`} />,
    );

  const nutTab = (on: boolean, mau: 'do' | 'trang') =>
    `min-h-11 rounded-full border-[3px] px-4 py-1.5 text-sm font-black transition sm:text-base ${
      on ? (mau === 'do' ? 'border-white bg-rose-600 text-white' : 'border-slate-800 bg-white text-slate-900') : 'border-white bg-white/55 text-slate-700'}`;

  return (
    <div className="mt-5">
      <div className="relative overflow-hidden rounded-[22px] border-[6px] border-white bg-gradient-to-b from-sky-100 to-sky-300 px-2 pb-5 pt-3 shadow-[0_8px_0_#5fb2d8] sm:px-4">
        <span aria-hidden className="absolute left-[4%] top-4 h-8 w-28 rounded-full bg-white/80" />
        <span aria-hidden className="absolute right-[6%] top-7 h-7 w-24 rounded-full bg-white/80" />
        <h2 className="relative text-center text-2xl font-black leading-tight text-rose-600 [paint-order:stroke_fill] [-webkit-text-stroke:2px_#fff] sm:text-4xl">
          {so.phep === 'cong' ? 'BẢNG CỘNG' : 'BẢNG TRỪ'} TRONG PHẠM VI 10
        </h2>

        <div className="relative mt-3 flex flex-wrap items-center justify-center gap-2">
          <button onClick={() => doiPhep('cong')} aria-pressed={so.phep === 'cong'} className={nutTab(so.phep === 'cong', 'do')}>Bảng cộng</button>
          <button onClick={() => doiPhep('tru')} aria-pressed={so.phep === 'tru'} className={nutTab(so.phep === 'tru', 'do')}>Bảng trừ</button>
          <span className="w-2" />
          {([['kq', 'Điền kết quả'], ['thieu', 'Điền số còn thiếu'], ['xem', 'Xem bảng']] as const).map(([id, ten]) => (
            <button key={id} onClick={() => doiCheDo(id)} aria-pressed={so.cheDo === id} className={nutTab(so.cheDo === id, 'trang')}>{ten}</button>
          ))}
        </div>

        {so.cheDo !== 'xem' && (
          <div className="relative mt-3 flex items-center justify-center gap-3 text-sm font-black text-slate-700">
            <span className="tabular-nums">{daXong}/{tong}</span>
            <span className="h-4 w-48 overflow-hidden rounded-full border-2 border-white bg-white/60 sm:w-72">
              <span className="block h-full bg-gradient-to-r from-amber-300 to-orange-500 transition-all" style={{ width: `${(daXong / tong) * 100}%` }} />
            </span>
            <span>ô đúng</span>
            {daXong > 0 && <button onClick={lamLai} className="rounded-full px-2 text-xs font-bold text-slate-500 underline">Làm lại</button>}
          </div>
        )}

        <div className="relative mt-3 grid grid-cols-2 items-start gap-2 sm:grid-cols-5 lg:grid-cols-9">
          {cot.map((c, i) => {
            const du = so.cheDo !== 'xem' && c.every((_, j) => so.xong[khoaO(so.phep, so.cheDo, i, j)]);
            return (
              <div key={i} className={`rounded-2xl px-1 pb-2 pt-1 shadow-[0_3px_0_rgba(0,0,0,.08)] ${du ? 'outline outline-4 outline-offset-2 outline-amber-300' : ''}`} style={{ background: MAU_COT[i] }}>
                <span className="block text-center text-4xl font-black leading-tight [paint-order:stroke_fill] [-webkit-text-stroke:2px_#fff]" style={{ color: MAU_SO[i] }}>
                  {so.phep === 'cong' ? '+' : '−'}{i + 1}
                </span>
                {c.map((d, j) => {
                  const o = viTriAn(so.cheDo, i, j);
                  const daDung = so.cheDo === 'xem' || !!so.xong[khoaO(so.phep, so.cheDo, i, j)];
                  const laDang = dang?.cot === i && dang?.dong === j;
                  const hop = (v: number) => daDung
                    ? <span className={`inline-grid h-8 min-w-8 place-items-center rounded-lg px-1 ${so.cheDo === 'xem' ? '' : 'border-2 border-emerald-500 bg-emerald-50 text-emerald-700'}`}>{v}</span>
                    : (
                      <button
                        ref={laDang ? oRef : undefined}
                        key={laDang ? `o-${lac}` : undefined}
                        onClick={() => chon({ cot: i, dong: j }, true)}
                        aria-label={`Ô trống: ${cauDoc(d, o)}`}
                        className={`inline-grid h-8 min-w-9 place-items-center rounded-lg px-1 ${laDang
                          ? `border-[3px] border-blue-700 bg-white text-blue-700 shadow-[0_0_0_4px_rgba(29,78,216,.2)] ${lac && sai ? 'animate-[nav-rung_.35s]' : ''}`
                          : 'border-2 border-dashed border-slate-500/45 bg-white/80'}`}
                      >
                        {laDang ? '?' : ''}
                      </button>
                    );
                  return (
                    <div key={j} className="flex items-center justify-center gap-0.5 whitespace-nowrap py-0.5 text-[17px] font-black tabular-nums text-slate-800">
                      {o === 'a' ? hop(d.a) : <span>{d.a}</span>}
                      <span>{d.phep === 'cong' ? '+' : '−'}</span>
                      {o === 'b' ? hop(d.b) : <span>{d.b}</span>}
                      <span>=</span>
                      {o === 'kq' ? hop(d.kq) : <span>{d.kq}</span>}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div aria-hidden className="mx-2 h-8 bg-[repeating-linear-gradient(90deg,#fff_0_14px,transparent_14px_26px)] opacity-90" />

      {/* Khay số: dính đáy màn hình (trên thanh điều hướng điện thoại) trong lúc bé làm bảng */}
      {so.cheDo !== 'xem' && (
        <div aria-live="polite" className="sticky bottom-[calc(62px+env(safe-area-inset-bottom))] z-[45] mt-2 rounded-2xl border-t-4 border-amber-300 bg-white/95 p-3 shadow-[0_-10px_30px_-12px_rgba(0,0,0,.25)] backdrop-blur lg:bottom-2">
          <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              {dong ? (
                <p className="flex items-center gap-2 whitespace-nowrap text-3xl font-black text-slate-900 sm:text-4xl">
                  {an === 'a' ? <O /> : dong.a} {dong.phep === 'cong' ? '+' : '−'} {an === 'b' ? <O /> : dong.b} = {an === 'kq' ? <O /> : dong.kq}
                </p>
              ) : (
                <p className="text-lg font-black text-slate-700">{daXong === tong ? 'Bé đã điền xong bảng này!' : 'Chạm một ô trống để bắt đầu'}</p>
              )}
              <div className="mt-1.5 flex min-h-9 flex-wrap items-center gap-0.5">
                {dong && sai > 0 ? (
                  dong.phep === 'cong' ? (
                    <>{qua(dong.a)}<span className="mx-1.5 h-7 w-[3px] rounded bg-slate-700" />{qua(dong.b)}<span className="ml-2 text-sm font-bold text-slate-500">Đếm hết số cam nhé</span></>
                  ) : (
                    <>{qua(dong.kq)}{qua(dong.b, true)}<span className="ml-2 text-sm font-bold text-slate-500">Có {dong.a} quả, bớt {dong.b} quả mờ, còn mấy?</span></>
                  )
                ) : dong ? <span className="text-sm font-bold text-slate-500">Bấm số đúng. Sai thì có quả cam giúp bé đếm.</span> : null}
              </div>
            </div>
            <div className="grid grid-cols-6 gap-1.5 sm:w-[360px]">
              {Array.from({ length: 11 }, (_, v) => (
                <button key={v} onClick={() => bamSo(v)} disabled={!dong}
                        className="h-12 rounded-xl bg-amber-100 text-2xl font-black text-slate-800 shadow-[0_4px_0_#e9c84d] transition active:translate-y-1 active:shadow-none disabled:opacity-40">
                  {v}
                </button>
              ))}
              <button onClick={() => { if (dong) { unlockAudio(); stopSpeaking(); speakText(cauDoc(dong, an)); } }} disabled={!dong}
                      className="h-12 rounded-xl bg-sky-100 text-sm font-black text-sky-800 shadow-[0_4px_0_#8cc4ea] transition active:translate-y-1 active:shadow-none disabled:opacity-40">
                Nghe
              </button>
            </div>
          </div>
        </div>
      )}

      {khen && (
        <div role="dialog" aria-label="Lời khen" className="fixed inset-0 z-[70] grid place-items-center bg-white/60 p-4">
          <PhaoAnMung khoa={`${khen.tieuDe}-${daXong}`} />
          <div className="w-full max-w-sm rounded-3xl border-[5px] border-amber-300 bg-white p-5 text-center shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={HO_CON} alt="Hổ con khen bé" className="mx-auto h-40 w-auto object-contain" />
            <p className="mt-2 text-3xl font-black text-rose-600">{khen.tieuDe}</p>
            <p className="font-bold text-slate-600">{khen.phu}</p>
            {khen.sao > 0 && <p className="mt-1 font-black text-amber-600">+{khen.sao} sao</p>}
            <button autoFocus onClick={() => setKhen(null)} className="mt-4 min-h-11 rounded-full bg-rose-600 px-6 py-2 font-black text-white shadow-[0_4px_0_#9f1239]">Học tiếp</button>
          </div>
        </div>
      )}
    </div>
  );
}

function O() {
  return <span className="inline-grid h-11 min-w-12 place-items-center rounded-xl border-[3px] border-blue-700 bg-blue-50 px-2 text-blue-700">?</span>;
}
