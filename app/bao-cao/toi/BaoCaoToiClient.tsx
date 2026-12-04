'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getCurrentChildId, isGuest } from '../../lib/childData';
import { xemBaoCaoToi, type BaoCaoToi } from '../../lib/giaDinh';
import NutGuiCo from '../../components/gia-dinh/NutGuiCo';

function viecToiNay(bc: BaoCaoToi): string {
  if (bc.canOn) return `Hỏi con 1 câu trong bài "${bc.canOn}" lúc ăn tối — đừng nói đáp án, để con tự nghĩ.`;
  if (bc.doc.some((d) => d.diem < 80)) return 'Nghe con đọc lại bài đọc hôm nay một lần, khen chỗ con đọc rõ.';
  if (!bc.choiCung) return 'Chơi "5 phút cùng con" — có sẵn kịch bản, không cần chuẩn bị.';
  return 'Khen con một câu cụ thể về điều con làm tốt hôm nay.';
}

export default function BaoCaoToiClient() {
  const [bc, setBc] = useState<BaoCaoToi | null>(null);
  const [loi, setLoi] = useState('');
  const [beId, setBeId] = useState(0);

  useEffect(() => {
    if (isGuest()) {
      setLoi('Báo cáo tối dành cho tài khoản đã đăng nhập.');
      return;
    }
    const q = new URLSearchParams(window.location.search);
    const be = Number(q.get('be')) || getCurrentChildId();
    const ngay = q.get('ngay') ?? undefined;
    if (!be) {
      setLoi('Chưa chọn bé.');
      return;
    }
    setBeId(be);
    void xemBaoCaoToi(be, ngay)
      .then(setBc)
      .catch((e: Error) => setLoi(e.message));
  }, []);

  if (loi)
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-16 text-center">
        <p className="text-slate-700">{loi}</p>
        <Link href="/login" className="rounded-xl bg-slate-900 px-4 py-2 font-bold text-white">
          Đăng nhập
        </Link>
      </div>
    );
  if (!bc) return <p className="py-16 text-center text-slate-400">Đang tải…</p>;

  const [, m, d] = bc.ngay.split('-');
  const pct = bc.tongCau ? Math.round((bc.tongDung / bc.tongCau) * 100) : 0;
  const so = [
    { so: bc.soBai, nhan: 'bài' },
    { so: bc.phut, nhan: 'phút' },
    { so: `${bc.tongDung}/${bc.tongCau}`, nhan: 'câu đúng' },
  ];

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4 bg-pink-50/40 px-4 py-6">
      <header className="flex flex-col gap-0.5">
        <span className="text-xs font-bold uppercase tracking-wider text-pink-700">Báo cáo tối · {d}/{m}</span>
        <h1 className="kid-display text-3xl font-black">Tối nay của {bc.ten}</h1>
      </header>
      <div className="grid grid-cols-3 gap-2">
        {so.map((x) => (
          <div key={x.nhan} className="flex flex-col items-center rounded-2xl border border-pink-200 bg-white py-3">
            <span className="kid-display text-2xl font-black">{x.so}</span>
            <span className="text-xs text-slate-500">{x.nhan}</span>
          </div>
        ))}
      </div>
      {!bc.soBai && !bc.doc.length ? (
        <p className="text-slate-700">Hôm nay {bc.ten} chưa học bài nào. Mai mình học 10 phút thôi nhé!</p>
      ) : (
        <ul className="flex flex-col gap-1.5 text-[15px]">
          <li>Đúng {pct}% số câu.</li>
          {bc.gioi && <li><b className="text-green-700">Làm tốt:</b> {bc.gioi}</li>}
          {bc.canOn && <li><b className="text-pink-700">Cần ôn:</b> {bc.canOn}</li>}
          {bc.doc.map((x) => (
            <li key={x.ten}>Đọc &quot;{x.ten}&quot;: {x.diem}/100</li>
          ))}
          {bc.choiCung && <li>Đã chơi cùng bố mẹ hôm nay.</li>}
          {bc.tapTrung && <li>Tập trung {bc.tapTrung.phut} phút ({bc.tapTrung.phien} phiên), rời màn hình {bc.tapTrung.roiMan} lần.</li>}
        </ul>
      )}
      {bc.cauSai.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="mb-2 text-sm font-bold text-slate-500">Câu con làm sai</h2>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
            {bc.cauSai.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>
      )}
      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-[15px] leading-relaxed">
        <b>Việc bố mẹ làm tối nay:</b> {viecToiNay(bc)}
      </section>
      {bc.soBai > 0 && beId > 0 && <NutGuiCo childId={beId} ten={bc.ten} />}
      <div className="flex flex-wrap gap-2">
        <Link href="/choi-cung-con" className="rounded-xl bg-orange-700 px-4 py-2.5 font-bold text-white">
          5 phút chơi cùng con
        </Link>
        <Link href="/gia-dinh" className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-bold">
          Cài đặt gia đình
        </Link>
      </div>
    </div>
  );
}
