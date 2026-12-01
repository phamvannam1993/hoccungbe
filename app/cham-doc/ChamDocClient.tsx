'use client';

import { useEffect, useRef, useState } from 'react';
import { speakSequence, speakText, stopSpeaking, unlockAudio } from '../components/edu/utils/speech';
import { chamDoc, type TiengCham } from '../lib/chamDoc';
import { getCurrentChildId } from '../lib/childData';
import { ghiDiemDoc } from '../lib/giaDinh';
import { addStars } from '../lib/stars';
import { TAP_DOC } from '../lib/tapDoc';
import { useNoi } from '../lib/useNoi';

type KetQua = { tieng: TiengCham[]; diem: number; tuSai: string[]; giay: number; sao: number };

function nhanXet(d: number) {
  if (d >= 90) return 'Đọc rất rõ ràng! Hổ Con nghe được gần hết.';
  if (d >= 70) return 'Đọc tốt! Còn vài tiếng chưa rõ, con đọc lại các tiếng tô đỏ nhé.';
  return 'Con đọc chậm lại, rõ từng tiếng một nha. Bấm vào tiếng tô đỏ để nghe mẫu.';
}

export default function ChamDocClient() {
  const [bi, setBi] = useState(0);
  const [kq, setKq] = useState<KetQua | null>(null);
  const batDauLuc = useRef(0);
  const noi = useNoi('vi-VN', true);
  const bai = TAP_DOC[bi];
  const vanBan = bai.sentences.join(' ');

  useEffect(() => () => stopSpeaking(), []);

  // Mic tắt (bé bấm dừng hoặc im lâu) → chấm.
  const dangNgheTruoc = useRef(false);
  useEffect(() => {
    if (dangNgheTruoc.current && !noi.dangNghe && noi.chu) {
      const r = chamDoc(vanBan, noi.chu);
      const giay = Math.round((Date.now() - batDauLuc.current) / 1000);
      const id = getCurrentChildId();
      let sao = 0;
      try {
        const khoa = `bhh_doc_${id}_${bai.slug}`;
        if (id && r.diem >= 80 && !localStorage.getItem(khoa)) {
          localStorage.setItem(khoa, '1');
          addStars(id, 3);
          sao = 3;
        }
      } catch {
        /* bỏ qua */
      }
      setKq({ ...r, giay, sao });
      if (id) void ghiDiemDoc(id, { ma: bai.slug, ten: bai.title, diem: r.diem, tuSai: r.tuSai, giay });
    }
    dangNgheTruoc.current = noi.dangNghe;
  }, [noi.dangNghe, noi.chu, vanBan, bai]);

  const doi = (i: number) => {
    stopSpeaking();
    setBi(i);
    setKq(null);
  };

  const batDau = () => {
    unlockAudio();
    stopSpeaking();
    setKq(null);
    batDauLuc.current = Date.now();
    noi.batDau();
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-5">
      <header className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-pink-700">Đọc to · Hổ Con chấm</span>
        <h1 className="kid-display text-3xl font-black text-slate-900">Chấm đọc tiếng Việt</h1>
        <p className="text-sm text-slate-600">Con bấm mic rồi đọc to bài dưới đây. Hổ Con nghe và tô xanh từng tiếng con đọc rõ.</p>
      </header>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn bài đọc">
        {TAP_DOC.map((b, i) => (
          <button key={b.slug} type="button" aria-pressed={i === bi} onClick={() => doi(i)} className={`min-h-10 rounded-full px-3.5 text-sm font-extrabold ${i === bi ? 'bg-pink-700 text-white' : 'border border-pink-200 bg-white text-pink-800'}`}>
            {b.emoji} {b.title}
          </button>
        ))}
      </div>

      <section className="flex flex-col gap-3 rounded-[20px] border border-pink-200 bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="kid-display text-xl font-black">{bai.title}</h2>
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              speakSequence(bai.sentences.map((s) => ({ text: s, lang: 'vi' as const })));
            }}
            className="min-h-10 rounded-xl border border-violet-300 bg-violet-50 px-3 text-sm font-extrabold text-violet-700"
          >
            Nghe đọc mẫu
          </button>
        </div>
        <p className="font-chu-mau flex flex-wrap gap-x-1.5 text-[22px] leading-[1.9]" aria-live="polite">
          {(kq?.tieng ?? vanBan.split(/\s+/).map((g) => ({ goc: g, dung: true }))).map((t, i) =>
            kq ? (
              <button
                key={i}
                type="button"
                onClick={() => {
                  unlockAudio();
                  speakText(t.goc.replace(/[.,!?]/g, ''), { lang: 'vi-VN' });
                }}
                className={`rounded-md px-0.5 ${t.dung ? 'bg-green-100 text-green-900' : 'bg-rose-100 text-rose-800 underline decoration-wavy'}`}
                aria-label={`${t.goc}${t.dung ? '' : ' — chưa rõ, bấm để nghe mẫu'}`}
              >
                {t.goc}
              </button>
            ) : (
              <span key={i}>
                {t.goc}
              </span>
            ),
          )}
        </p>
        {noi.dangNghe && (
          <p role="status" className="rounded-xl bg-sky-50 px-3 py-2 text-sm text-sky-800">
            Hổ Con đang nghe… {noi.chu} <span className="text-slate-400">{noi.tamThoi}</span>
          </p>
        )}
      </section>

      {kq && (
        <section className="flex flex-col gap-2 rounded-[20px] border border-green-200 bg-green-50 p-4" aria-live="polite">
          <div className="flex items-baseline justify-between">
            <span className="kid-display text-3xl font-black text-green-800">{kq.diem}/100</span>
            <span className="text-sm text-slate-600">{kq.giay} giây</span>
          </div>
          <p className="text-[15px]">{nhanXet(kq.diem)}</p>
          {kq.tuSai.length > 0 && <p className="text-sm text-slate-700">Tiếng cần đọc lại: <b>{kq.tuSai.join(', ')}</b></p>}
          {kq.sao > 0 && <p className="font-extrabold text-amber-700">+{kq.sao} sao cho bài đọc tốt!</p>}
        </section>
      )}

      {noi.coHoTro ? (
        <button
          type="button"
          onClick={() => (noi.dangNghe ? noi.dung() : batDau())}
          aria-pressed={noi.dangNghe}
          className={`kid-display flex min-h-16 items-center justify-center gap-2 rounded-2xl text-lg font-black text-white ${noi.dangNghe ? 'bg-rose-600' : 'bg-pink-700'}`}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0014 0" />
            <path d="M12 18v3" />
          </svg>
          {noi.dangNghe ? 'Đọc xong rồi' : kq ? 'Đọc lại' : 'Bắt đầu đọc'}
        </button>
      ) : (
        <p className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
          Trình duyệt này chưa nghe được giọng nói. Bố mẹ mở Bé Hay Học bằng Chrome (Android, máy tính) hoặc Safari (iPhone) để con đọc cho Hổ Con chấm nhé.
        </p>
      )}
      {noi.loi && (
        <p role="alert" className="text-center text-sm font-bold text-rose-700">
          {noi.loi}
        </p>
      )}
      <p className="text-center text-xs text-slate-500">Giọng đọc chỉ được trình duyệt nhận dạng để chấm, Bé Hay Học không lưu âm thanh của con.</p>
    </div>
  );
}
