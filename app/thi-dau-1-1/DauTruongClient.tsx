'use client';

/* Đấu trường 1 đấu 1: bé đua với "bóng" — lượt làm thật của một bạn khác trên cùng bài tập (đúng/sai thật, nhịp suy từ
 * tổng thời gian), hoặc Bạn Robot khi khoá chưa có lượt nào. Lúc nào vào cũng có trận, không phải chờ ai online.
 * Kết quả trận lưu trên máy (thắng/thua/chuỗi/hạng); không ghi đè điểm bài tập của bé. */
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getCurrentChildId, listChildren } from '../lib/childData';
import { thuongSao } from '../lib/stars';
import { anhMacDinh, docThanhTich, ghiKetQua, hangDau, layTran, type CauDau, type ThanhTichDau, type TranDau } from '../lib/thiDau';
import { speakSequence, stopSpeaking, unlockAudio } from '../components/edu/utils/speech';
import { cacMauDoc } from '../components/edu/utils/tachGiong';
import { preprocessTTS } from '../components/edu/utils/ttsText';
import { ghepSlug, LOP, MON, tenKhoa } from '../components/thi-dau/chonKhoa';

// Đồng hồ cho handler / interval (đặt ngoài component để lint không nhầm là gọi trong lúc render).
const bayGio = () => Date.now();

type Pha = 'sanh' | 'ghep' | 'vs' | 'dau' | 'xong';
type KeHoach = { luc: number; dung: boolean }[]; // mốc ms (tính từ lúc bắt đầu) bóng trả lời xong từng câu
const CO_VU = ['Cố lên!', 'Hay quá!', 'Đua tiếp nào!'];
const XE_TOI = '/games/knowledge-race/assets/car-red.svg';
const XE_BAN = '/games/knowledge-race/assets/car-blue.svg';

function lapKeHoach(t: TranDau): KeHoach {
  const { doiThu, cau } = t;
  let luc = 0;
  return cau.map((c) => {
    luc += doiThu.giayMoiCau * 1000 * (0.7 + Math.random() * 0.6);
    const dung = String(c.id) in doiThu.dungSai ? doiThu.dungSai[String(c.id)] : Math.random() < doiThu.tiLeDung;
    return { luc: Math.round(luc), dung };
  });
}

function phatAm(ten: 'correct' | 'wrong') {
  try { const a = new Audio(`/sounds/${ten}.mp3`); a.volume = 0.6; void a.play(); } catch { /* bỏ qua */ }
}

function Chip({ on, children, onClick, id }: { on: boolean; children: React.ReactNode; onClick: () => void; id: string }) {
  return (
    <button id={id} type="button" onClick={onClick} aria-pressed={on} className="rounded-full border-2 px-3.5 py-1.5 text-sm font-black transition"
      style={on ? { background: '#7c4dff', borderColor: '#7c4dff', color: '#fff' } : { background: '#fff', borderColor: '#e2d4fb', color: '#5b21b6' }}>
      {children}
    </button>
  );
}

function Xe({ src, ten, buoc, tong, bong, loiNoi }: { src: string; ten: string; buoc: number; tong: number; bong?: boolean; loiNoi?: string | null }) {
  const phan = tong ? Math.min(1, buoc / tong) : 0;
  return (
    <div className="relative h-[72px] border-b-2 border-dashed border-slate-900/25 last:border-b-0">
      <div className="absolute top-1/2 flex items-center gap-1.5 transition-[left] duration-500 ease-[cubic-bezier(.3,1.4,.5,1)]"
        style={{ left: `calc(${phan} * (100% - 150px) + 8px)`, transform: 'translateY(-50%)', opacity: bong ? 0.85 : 1 }}>
        <Image src={src} alt="" width={64} height={38} unoptimized />
        <span className="rounded-full border-2 border-slate-800 bg-white px-2 py-0.5 text-xs font-black whitespace-nowrap">{ten}</span>
        {loiNoi && <span className="absolute -top-5 left-16 rounded-xl border-2 border-slate-800 bg-white px-2 py-0.5 text-xs font-black whitespace-nowrap animate-bounce">{loiNoi}</span>}
      </div>
    </div>
  );
}

export default function DauTruongClient({ monDau, lopDau }: { monDau: string; lopDau: number }) {
  const [mon, setMon] = useState(monDau);
  const [lop, setLop] = useState(lopDau);
  const slug = ghepSlug(mon, lop);
  const [pha, setPha] = useState<Pha>('sanh');
  const [loi, setLoi] = useState('');
  const [tran, setTran] = useState<TranDau | null>(null);
  const [childId, setChildId] = useState(0);
  const [tenToi, setTenToi] = useState('Con');
  const [anhToi, setAnhToi] = useState<string | null>(null);
  const [tt, setTt] = useState<ThanhTichDau>({ thang: 0, thua: 0, chuoi: 0, chuoiMax: 0 });
  const [demNguoc, setDemNguoc] = useState(3);

  // trong trận
  const [i, setI] = useState(0);
  const [chon, setChon] = useState<string | null>(null);
  const [dungToi, setDungToi] = useState(0);
  const [diem, setDiem] = useState(0);
  const [combo, setCombo] = useState(0);
  const [buocBan, setBuocBan] = useState(0);
  const [noiToi, setNoiToi] = useState<string | null>(null);
  const [noiBan, setNoiBan] = useState<string | null>(null);
  const keHoach = useRef<KeHoach>([]);
  const batDau = useRef(0);
  const batDauCau = useRef(0);
  const xongToiLuc = useRef(0);
  const buocBanRef = useRef(0);
  const [ketQuaTran, setKetQuaTran] = useState<{ thang: boolean; dungBan: number }>({ thang: false, dungBan: 0 });

  useEffect(() => {
    // Đọc máy (localStorage) sau khi gắn trang, trong hàm async như useKid — tránh lệch nội dung lúc hydrate.
    let con = true;
    (async () => {
      const id = getCurrentChildId();
      setChildId(id);
      setTt(docThanhTich(id));
      if (!id) return;
      try {
        const c = (await listChildren()).find((x) => Number(x.id) === id);
        if (con && c) { setTenToi((c.nickname || c.fullName.split(/\s+/).pop() || 'Con').slice(0, 16)); setAnhToi(c.avatarUrl || null); }
      } catch { /* khách / lỗi mạng: giữ "Con" */ }
    })();
    return () => { con = false; };
  }, []);

  useEffect(() => { window.history.replaceState(null, '', `/thi-dau-1-1?khoa=${slug}`); }, [slug]);

  const vaoTran = useCallback(async () => {
    unlockAudio();
    setLoi('');
    setPha('ghep');
    try {
      const t = await layTran(slug, childId);
      setTran(t);
      keHoach.current = lapKeHoach(t);
      setI(0); setChon(null); setDungToi(0); setDiem(0); setCombo(0); setBuocBan(0); buocBanRef.current = 0; setNoiToi(null); setNoiBan(null);
      setDemNguoc(3);
      setPha('vs');
    } catch (e) {
      setLoi((e as Error).message || 'Chưa ghép được trận, thử lại nhé.');
      setPha('sanh');
    }
  }, [slug, childId]);

  // Đếm ngược màn đối mặt
  useEffect(() => {
    if (pha !== 'vs') return;
    const h = setTimeout(() => {
      if (demNguoc <= 0) { batDau.current = bayGio(); batDauCau.current = bayGio(); setPha('dau'); return; }
      setDemNguoc((d) => d - 1);
    }, demNguoc <= 0 ? 500 : 900);
    return () => clearTimeout(h);
  }, [pha, demNguoc]);

  // Bóng chạy theo kế hoạch
  useEffect(() => {
    if (pha !== 'dau') return;
    const h = setInterval(() => {
      const da = bayGio() - batDau.current;
      const kh = keHoach.current;
      const xong = kh.filter((x) => x.luc <= da);
      const buoc = xong.filter((x) => x.dung).length;
      if (buoc > buocBanRef.current) {
        buocBanRef.current = buoc;
        setBuocBan(buoc);
        if (buoc % 3 === 0) { setNoiBan('Hay quá!'); setTimeout(() => setNoiBan(null), 1400); }
      }
    }, 250);
    return () => clearInterval(h);
  }, [pha]);

  // Đọc câu hỏi (lớp 1–2 đọc to)
  const cau: CauDau | undefined = tran?.cau[i];
  useEffect(() => {
    if (pha !== 'dau' || !cau || lop > 2) return;
    // Tiếng Anh: tách đoạn Anh (giọng Mỹ) / Việt (giọng Việt) như trang làm bài — "Bạn nói 'Goodbye'…" không đọc cả câu giọng Anh.
    const mau = mon === 'tieng-anh'
      ? cacMauDoc(cau.text, preprocessTTS, cau.options.map((o) => o.text))
      : [{ text: preprocessTTS(cau.text), lang: 'vi' as const }];
    stopSpeaking();
    if (mau.length) speakSequence(mau);
  }, [pha, cau, lop, mon]);

  const ketThuc = useCallback((dungCuoi: number) => {
    if (!tran) return;
    xongToiLuc.current = bayGio() - batDau.current;
    const kh = keHoach.current;
    const dungBan = kh.filter((x) => x.dung).length;
    const lucBan = kh[kh.length - 1]?.luc ?? 0;
    const thang = dungCuoi > dungBan || (dungCuoi === dungBan && xongToiLuc.current <= lucBan);
    setBuocBan(dungBan);
    setKetQuaTran({ thang, dungBan });
    setTt(ghiKetQua(childId, thang));
    // Sao chung: 1 sao mỗi câu đúng, thắng thêm 3 (trần ngày của 'thi-dau').
    if (dungCuoi > 0) thuongSao(childId, 'thi-dau', dungCuoi + (thang ? 3 : 0), { lyDo: thang ? 'thắng trận' : 'thi đấu' });
    phatAm(thang ? 'correct' : 'wrong');
    setPha('xong');
  }, [tran, childId]);

  const traLoi = (key: string) => {
    if (!cau || chon) return;
    setChon(key);
    const dung = key === cau.correct;
    const giay = (bayGio() - batDauCau.current) / 1000;
    const dungMoi = dungToi + (dung ? 1 : 0);
    if (dung) {
      phatAm('correct');
      setDungToi(dungMoi);
      setCombo((c) => c + 1);
      setDiem((d) => d + 100 + Math.max(0, Math.round((6 - giay) * 10)));
    } else {
      phatAm('wrong');
      setCombo(0);
    }
    setTimeout(() => {
      if (!tran) return;
      if (i + 1 >= tran.cau.length) { ketThuc(dungMoi); return; }
      setI(i + 1);
      setChon(null);
      batDauCau.current = bayGio();
    }, dung ? 650 : 1300);
  };

  const coVu = (t: string) => { setNoiToi(t); setTimeout(() => setNoiToi(null), 1400); };

  const hang = useMemo(() => hangDau(tt.thang), [tt.thang]);
  const anhBan = tran?.doiThu.avatarUrl || (tran ? anhMacDinh(tran.doiThu.ten) : '');
  const tong = tran?.cau.length ?? 0;

  return (
    <div className="kid-bg min-h-screen">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-5 grid gap-5">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm">
          <Link href="/" className="font-bold kid-display text-purple-600">Trang chủ</Link>
          <span className="text-pink-500">›</span>
          <span className="font-black kid-display text-pink-500">Đấu trường</span>
        </nav>

        {(pha === 'sanh' || pha === 'ghep') && (
          <>
            <header className="grid gap-1">
              <p className="text-xs font-black uppercase tracking-widest text-violet-600 kid-display">Đấu trường Bé Hay Học</p>
              <h1 className="text-3xl sm:text-5xl font-black kid-display text-slate-800">Đua 1 đấu 1 với bạn cùng lớp</h1>
              <p className="text-sm text-slate-600 max-w-[62ch]">Trả lời đúng là xe chạy lên, đúng liền nhiều câu nổ combo. Đối thủ là lượt chơi thật của một bạn cùng khoá, nên lúc nào vào cũng có trận.</p>
            </header>

            <div className="grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
              <div className="bg-white rounded-3xl border-4 border-violet-200 p-4 sm:p-5 grid gap-4 content-start" style={{ boxShadow: '0 8px 30px rgba(124,77,255,0.12)' }}>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn lớp">
                  {LOP.map((l) => <Chip key={l} id={`dt-lop-${l}`} on={lop === l} onClick={() => setLop(l)}>Lớp {l}</Chip>)}
                </div>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn môn">
                  {MON.map((m) => <Chip key={m.id} id={`dt-mon-${m.id}`} on={mon === m.id} onClick={() => setMon(m.id)}>{m.ten}</Chip>)}
                </div>
                <button type="button" id="vao-tran" onClick={vaoTran} disabled={pha === 'ghep'}
                  className="kid-btn-3d text-lg text-white !py-3.5 disabled:opacity-70"
                  style={{ background: 'linear-gradient(135deg, #FF6B9D, #FF9F45)', boxShadow: '0 6px 0 #c0392b' }}>
                  {pha === 'ghep' ? 'Đang tìm đối thủ…' : `Vào trận nhanh · ${tenKhoa(mon, lop)}`}
                </button>
                {loi && <p className="text-sm font-bold text-rose-600" role="alert">{loi}</p>}
                <div className="grid gap-2 sm:grid-cols-2">
                  <Link href="/san-choi-tri-tue/phong" className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-3 hover:bg-amber-100">
                    <b className="block font-black kid-display text-amber-800">Phòng của lớp</b>
                    <small className="text-xs text-amber-900/80">Cô hoặc ba mẹ tạo phòng, cả lớp vào bằng mã.</small>
                  </Link>
                  <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-3">
                    <b className="block font-black kid-display text-slate-600">Đấu trường 10 bé</b>
                    <small className="text-xs text-slate-500">Mỗi bé 3 tim, ai trụ cuối thắng. Sắp có.</small>
                  </div>
                </div>
              </div>

              <aside className="rounded-3xl p-4 sm:p-5 grid gap-3 content-start text-white" style={{ background: '#21335a' }} aria-label="Thành tích của con">
                <div className="flex items-center gap-3">
                  <Image src={anhToi || anhMacDinh(tenToi)} alt="" width={52} height={52} unoptimized={!!anhToi} className="rounded-full border-2 border-white object-cover" style={{ width: 52, height: 52 }} />
                  <div className="min-w-0">
                    <b className="block truncate text-lg font-black kid-display">{tenToi}</b>
                    <span className="rounded-full px-2.5 py-0.5 text-xs font-black" style={{ background: hang.mau }}>Hạng {hang.ten}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[['Thắng', tt.thang], ['Thua', tt.thua], ['Chuỗi thắng', tt.chuoi]].map(([t, v]) => (
                    <div key={String(t)} className="rounded-2xl bg-white/10 py-2"><b className="block text-2xl font-black kid-display">{v}</b><small className="text-xs text-white/75">{t}</small></div>
                  ))}
                </div>
                {hang.toiHangSau != null && <p className="text-sm text-white/85">Thắng thêm {hang.toiHangSau} trận là lên hạng {hang.tenSau}.</p>}
                <p className="text-xs text-white/60">Cổ vũ trong trận bằng câu có sẵn, không có ô gõ chữ.</p>
              </aside>
            </div>
          </>
        )}

        {pha === 'vs' && tran && (
          <div className="rounded-3xl border-4 border-slate-800 overflow-hidden grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-4 py-8 text-center text-white"
            style={{ background: 'linear-gradient(110deg,#ff5c93 0 49.6%,#21335a 49.6% 50.4%,#7c4dff 50.4% 100%)', boxShadow: '0 7px 0 #1f2a44' }}>
            <div className="grid justify-items-center gap-2 min-w-0">
              <Image src={anhToi || anhMacDinh(tenToi)} alt="" width={88} height={88} unoptimized={!!anhToi} className="rounded-full border-4 border-white object-cover" style={{ width: 88, height: 88 }} />
              <b className="max-w-full truncate text-xl font-black kid-display">{tenToi}</b>
            </div>
            <div className="text-6xl sm:text-7xl font-black kid-display text-yellow-300" style={{ WebkitTextStroke: '3px #1f2a44', paintOrder: 'stroke' }}>VS</div>
            <div className="grid justify-items-center gap-2 min-w-0">
              <Image src={anhBan} alt="" width={88} height={88} unoptimized={!!tran.doiThu.avatarUrl} className="rounded-full border-4 border-white object-cover" style={{ width: 88, height: 88 }} />
              <b className="max-w-full truncate text-xl font-black kid-display">{tran.doiThu.ten}</b>
            </div>
            <p className="col-span-3 text-lg font-bold kid-display">{tran.bai.title} · {tong} câu · bắt đầu sau <span className="text-3xl text-yellow-300">{demNguoc || 'Đua!'}</span></p>
          </div>
        )}

        {pha === 'dau' && tran && cau && (
          <div className="bg-white rounded-3xl border-4 border-slate-800 p-4 sm:p-5 grid gap-4" style={{ boxShadow: '0 7px 0 #1f2a44' }}>
            <div className="rounded-2xl border-2 border-sky-100 bg-sky-50 p-4 grid gap-3">
              <div className="flex flex-wrap justify-between gap-2 text-sm font-black text-slate-500">
                <span>Câu {i + 1}/{tong}</span>
                <span>Điểm: <b className="text-pink-600 tabular-nums">{diem}</b></span>
              </div>
              {cau.imageUrl && <Image src={cau.imageUrl} alt="Hình minh hoạ câu hỏi" width={360} height={200} unoptimized className="max-h-48 w-auto justify-self-center rounded-xl object-contain" />}
              <p className="text-xl sm:text-2xl font-black kid-display text-slate-800">{cau.text.replace(/\[b\d+\]/g, '___')}</p>
              <div className={`grid gap-2 ${cau.options.length <= 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
                {cau.options.map((o) => {
                  const laDung = chon && o.key === cau.correct;
                  const laSai = chon === o.key && o.key !== cau.correct;
                  return (
                    <button key={o.key} id={`tl-${i}-${o.key}`} type="button" onClick={() => traLoi(o.key)} disabled={!!chon}
                      className="rounded-2xl border-[3px] border-slate-800 px-2 py-2.5 text-lg font-black kid-display text-slate-800 transition active:translate-y-0.5"
                      style={{ background: laDung ? '#bbf7d0' : laSai ? '#fecaca' : '#fff', boxShadow: '0 4px 0 #1f2a44' }}>
                      {o.text}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border-[3px] border-slate-800" style={{ background: 'repeating-linear-gradient(90deg,#7dd56f 0 40px,#8fe07f 40px 80px)' }} aria-label="Đường đua">
              <Xe src={XE_TOI} ten={tenToi} buoc={dungToi} tong={tong} loiNoi={noiToi} />
              <Xe src={XE_BAN} ten={tran.doiThu.ten} buoc={buocBan} tong={tong} bong loiNoi={noiBan} />
              <div className="absolute right-0 top-0 bottom-0 w-5" aria-hidden style={{ background: 'conic-gradient(#1f2a44 25%,#fff 0 50%,#1f2a44 0 75%,#fff 0) 0 0/10px 10px' }} />
              {combo >= 2 && <span key={combo} className="absolute right-8 top-1.5 text-xl font-black kid-display text-orange-500 animate-bounce" style={{ WebkitTextStroke: '1.5px #1f2a44', paintOrder: 'stroke' }}>Combo x{combo}!</span>}
            </div>

            <div className="flex flex-wrap items-center gap-2" aria-label="Cổ vũ">
              {CO_VU.map((t, k) => (
                <button key={t} id={`co-vu-${k}`} type="button" onClick={() => coVu(t)} className="rounded-full border-2 border-slate-800 bg-yellow-300 px-3 py-1.5 text-sm font-black text-slate-800">{t}</button>
              ))}
              {tran.doiThu.loai === 'bong' && <span className="text-xs text-slate-500">Xe xanh chạy theo lượt chơi thật của {tran.doiThu.ten}.</span>}
            </div>
          </div>
        )}

        {pha === 'xong' && tran && (() => {
          const { thang, dungBan } = ketQuaTran;
          return (
            <div className="grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
              <div className="bg-white rounded-3xl border-4 border-slate-800 p-5 grid gap-3 justify-items-start" style={{ boxShadow: '0 7px 0 #1f2a44' }}>
                <Image src={thang ? '/assets/images/05-trophy-cup.webp' : '/assets/images/04-medal-ribbon.webp'} alt="" width={96} height={96} />
                <h2 className="text-3xl font-black kid-display text-slate-800">{thang ? `${tenToi} thắng!` : Math.abs(dungToi - dungBan) <= 1 ? `${tran.doiThu.ten} thắng sát nút!` : `${tran.doiThu.ten} thắng trận này`}</h2>
                <p className="text-slate-600">
                  Con đúng {dungToi}/{tong} câu, {tran.doiThu.ten} đúng {dungBan}/{tong} câu.
                  {dungToi === dungBan ? (thang ? ' Bằng câu, con nhanh hơn.' : ` Bằng câu, ${tran.doiThu.ten} nhanh hơn.`) : ''}
                </p>
                <div className="flex flex-wrap gap-2 text-sm font-black">
                  <span className="rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5">{diem} điểm trận</span>
                  {tt.chuoi >= 2 && <span className="rounded-xl border-2 border-amber-200 bg-amber-50 px-3 py-1.5 text-amber-800">Chuỗi thắng {tt.chuoi}</span>}
                  <span className="rounded-xl px-3 py-1.5 text-white" style={{ background: hang.mau }}>Hạng {hang.ten}</span>
                </div>
                {!thang && <p className="text-sm text-slate-500">Thua cũng không sao. Ôn lại bài này rồi đấu tiếp nhé!</p>}
                <div className="flex flex-wrap gap-2 pt-1">
                  <button type="button" id="dau-tiep" onClick={vaoTran} className="kid-btn-3d text-base text-white !px-6 !py-2.5" style={{ background: 'linear-gradient(135deg, #FF6B9D, #FF9F45)', boxShadow: '0 5px 0 #c0392b' }}>Đấu trận mới</button>
                  <Link href={`/lessons/${tran.bai.lessonId}`} className="kid-btn-3d text-base text-white !px-6 !py-2.5" style={{ background: 'linear-gradient(135deg, #6BCB77, #4ECDC4)', boxShadow: '0 5px 0 #0e7490' }}>Ôn bài này</Link>
                  <button type="button" id="ve-sanh" onClick={() => setPha('sanh')} className="rounded-2xl border-2 border-slate-300 px-4 py-2 text-sm font-black text-slate-600">Về sảnh</button>
                </div>
              </div>
              <aside className="rounded-3xl p-5 grid gap-3 content-start text-white" style={{ background: '#21335a' }}>
                <h3 className="text-xl font-black kid-display">Hạng Đấu trường</h3>
                <p className="text-sm text-white/85">{tt.thang} trận thắng · chuỗi dài nhất {tt.chuoiMax}</p>
                {hang.toiHangSau != null ? (
                  <p className="text-sm">Thắng thêm <b className="text-yellow-300">{hang.toiHangSau}</b> trận nữa là lên hạng {hang.tenSau}.</p>
                ) : <p className="text-sm">Con đã ở hạng cao nhất!</p>}
                <Link href={`/xep-hang?khoa=${slug}`} className="text-sm font-black text-yellow-300 underline underline-offset-2">Xem bảng xếp hạng {tenKhoa(mon, lop)} →</Link>
              </aside>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
