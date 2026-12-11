'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import CongBoMe from '../components/gia-dinh/CongBoMe';
import { NHAC_NGHI_MAT } from '../components/gia-dinh/GiaDinhNen';
import NhacTrenMay from '../components/gia-dinh/NhacTrenMay';
import TienBoCuaCon from '../components/gia-dinh/TienBoCuaCon';
import { getCurrentChildId, gradeLabel, isGuest, listChildren, setCurrentChildId, updateChild, type Child } from '../lib/childData';
import {
  baiCuaTuan,
  baiTheoLop,
  docCaiDat,
  guiThuBaoCao,
  suaCaiDat,
  tuanHoc,
  xoaDuLieuBe,
  xuatDuLieu,
  type BaiTrenLop,
  type CaiDat,
  type QuaBoMe,
} from '../lib/giaDinh';
import { getStarState } from '../lib/stars';
import MoiNhomZalo from '../components/MoiNhomZalo';

const PHUT = [0, 10, 15, 20, 30, 45];
const MO_KHOA = 'bhh_gd_mo'; // đã qua cổng bố mẹ trong phiên này

function The({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={`flex flex-col gap-3 rounded-[18px] border border-slate-200 bg-white p-4 ${className}`}>{children}</section>;
}

function Dong({ ten, phu, children }: { ten: string; phu?: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-3 border-b border-slate-100 py-2 last:border-0">
      <span className="flex min-w-0 flex-col">
        <span className="text-[15px] font-extrabold text-slate-800">{ten}</span>
        {phu && <span className="text-xs text-slate-500">{phu}</span>}
      </span>
      {children}
    </div>
  );
}

function CongTac({ bat, nhan, onDoi, tat }: { bat: boolean; nhan: string; onDoi: (v: boolean) => void; tat?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={bat}
      aria-label={nhan}
      disabled={tat}
      onClick={() => onDoi(!bat)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition disabled:opacity-40 ${bat ? 'bg-green-700' : 'bg-slate-300'}`}
    >
      <span className={`absolute top-[3px] h-[22px] w-[22px] rounded-full bg-white transition-all ${bat ? 'right-[3px]' : 'left-[3px]'}`} />
    </button>
  );
}

/** Tải trước các trang bài của tuần bằng khung ẩn → service worker lưu trang + dữ liệu bài. */
async function taiTruoc(hrefs: string[], onTien: (n: number) => void) {
  for (let i = 0; i < hrefs.length; i++) {
    await new Promise<void>((xong) => {
      const f = document.createElement('iframe');
      f.src = hrefs[i];
      f.title = 'tải trước';
      f.setAttribute('aria-hidden', 'true');
      f.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px';
      const thoi = setTimeout(() => {
        f.remove();
        xong();
      }, 15_000);
      f.onload = () => {
        // chờ trang gọi API xong rồi mới bỏ khung
        setTimeout(() => {
          clearTimeout(thoi);
          f.remove();
          xong();
        }, 4000);
      };
      document.body.appendChild(f);
    });
    onTien(i + 1);
  }
}

export default function GiaDinhClient() {
  const [mo, setMo] = useState(false);
  const [kids, setKids] = useState<Child[]>([]);
  const [chon, setChon] = useState(0);
  const [cd, setCd] = useState<CaiDat | null>(null);
  const [bai, setBai] = useState<{ toan: BaiTrenLop[]; tv: BaiTrenLop[] }>({ toan: [], tv: [] });
  const [baoLoi, setBaoLoi] = useState('');
  const [tin, setTin] = useState('');
  const [khach, setKhach] = useState(false);

  useEffect(() => {
    try {
      setMo(sessionStorage.getItem(MO_KHOA) === '1');
    } catch {
      /* bỏ qua */
    }
    setKhach(isGuest());
    void listChildren()
      .then((ds) => {
        setKids(ds);
        const id = getCurrentChildId();
        setChon(ds.find((k) => k.id === id)?.id ?? ds[0]?.id ?? 0);
      })
      .catch(() => setKids([]));
  }, []);

  const be = kids.find((k) => k.id === chon);
  const lop = be?.currentLevel ?? '1';

  useEffect(() => {
    if (!chon || !mo) return;
    setCd(null);
    void docCaiDat(chon).then(setCd);
    void baiTheoLop(lop).then(setBai);
  }, [chon, mo, lop]);

  const sua = useCallback(
    async (thay: Parameters<typeof suaCaiDat>[1]) => {
      if (!chon) return;
      setBaoLoi('');
      try {
        setCd(await suaCaiDat(chon, thay));
      } catch (e) {
        setBaoLoi(e instanceof Error ? e.message : 'Không lưu được, thử lại nhé');
      }
    },
    [chon],
  );

  if (!mo) {
    return (
      <div className="grid min-h-[70vh] place-items-center px-4 py-10">
        <CongBoMe
          onMo={() => {
            try {
              sessionStorage.setItem(MO_KHOA, '1');
            } catch {
              /* bỏ qua */
            }
            setMo(true);
          }}
        />
      </div>
    );
  }

  const ten = be?.nickname || be?.fullName || 'bé';
  const tuan = tuanHoc(new Date(), cd?.lechTuan ?? 0);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3 px-4 py-5">
      <header className="flex flex-col gap-0.5">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Khu bố mẹ · đã mở bằng mã</span>
        <h1 className="kid-display text-3xl font-black text-slate-900">Gia đình</h1>
      </header>
      <MoiNhomZalo kieu="the" spot="gia-dinh" />

      <div role="tablist" aria-label="Chọn con" className="flex flex-wrap gap-2">
        {kids.map((k) => (
          <button
            key={k.id}
            type="button"
            role="tab"
            aria-selected={k.id === chon}
            onClick={() => {
              setChon(k.id);
              setCurrentChildId(k.id);
            }}
            className={`min-h-10 rounded-full px-4 text-sm font-extrabold ${k.id === chon ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-600'}`}
          >
            {k.nickname || k.fullName} · {gradeLabel(k.currentLevel)}
          </button>
        ))}
        <Link href="/ho-so-be" aria-label="Thêm con" className="grid h-10 w-10 place-items-center rounded-full border border-dashed border-slate-400 bg-white text-xl font-black text-slate-600">
          +
        </Link>
      </div>

      {be && !khach && (
        <The>
          <label className="flex items-start justify-between gap-3">
            <span className="flex flex-col">
              <b className="text-slate-900">Hiện {ten} trên bảng xếp hạng</b>
              <small className="text-slate-500">Bảng xếp hạng khoá học và Đấu trường chỉ hiện biệt danh và ảnh đại diện của con.</small>
            </span>
            <input
              id="hien-xep-hang"
              type="checkbox"
              className="mt-1 h-5 w-5 shrink-0 accent-slate-900"
              checked={!be.prefsJson?.anXepHang}
              onChange={async (e) => {
                const prefsJson = { ...(be.prefsJson ?? {}), anXepHang: !e.target.checked };
                try {
                  const moi = await updateChild(be.id, { prefsJson });
                  setKids((ds) => ds.map((k) => (k.id === be.id ? { ...k, prefsJson: moi?.prefsJson ?? prefsJson } : k)));
                  setTin(prefsJson.anXepHang ? `Đã ẩn ${ten} khỏi bảng xếp hạng.` : `${ten} sẽ hiện lại trên bảng xếp hạng.`);
                } catch {
                  setBaoLoi('Chưa lưu được cài đặt bảng xếp hạng, thử lại nhé.');
                }
              }}
            />
          </label>
        </The>
      )}

      {!kids.length && (
        <The>
          <p className="text-slate-700">Chưa có hồ sơ bé. Tạo hồ sơ để đặt giờ học, giao bài và nhận báo cáo tối.</p>
          <Link href="/ho-so-be" className="self-start rounded-xl bg-slate-900 px-4 py-2 font-bold text-white">
            Tạo hồ sơ bé
          </Link>
        </The>
      )}

      {baoLoi && (
        <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-sm font-bold text-rose-700">
          {baoLoi}
        </p>
      )}

      {be && !cd && <p className="text-slate-500">Đang tải cài đặt của {ten}…</p>}

      {be && cd && (
        <>
          <The className="gap-0 py-1">
            {NHAC_NGHI_MAT && (
              <Dong ten="Mỗi lần học tối đa" phu="Hết giờ Hổ Con nhắc nghỉ mắt 5 phút">
                <select
                  aria-label="Mỗi lần học tối đa"
                  value={cd.phutMoiLan}
                  onChange={(e) => void sua({ phutMoiLan: Number(e.target.value) })}
                  className="min-h-10 rounded-xl border border-slate-200 bg-white px-2 font-extrabold text-violet-700"
                >
                  {PHUT.map((p) => (
                    <option key={p} value={p}>
                      {p ? `${p} phút` : 'Không giới hạn'}
                    </option>
                  ))}
                </select>
              </Dong>
            )}
            <Dong ten="Giờ đi ngủ" phu="Sau giờ này (tới 6 giờ sáng) app chỉ mở truyện nghe">
              <span className="flex items-center gap-2">
                <input
                  type="time"
                  aria-label="Giờ đi ngủ"
                  value={cd.gioDiNgu ?? ''}
                  onChange={(e) => void sua({ gioDiNgu: e.target.value || null })}
                  className="min-h-10 rounded-xl border border-slate-200 px-2 font-extrabold text-violet-700"
                />
                {cd.gioDiNgu && (
                  <button type="button" onClick={() => void sua({ gioDiNgu: null })} className="text-xs font-bold text-slate-500 underline">
                    Tắt
                  </button>
                )}
              </span>
            </Dong>
            <Dong ten="Báo cáo tối qua email + thông báo" phu={khach ? 'Cần đăng nhập để nhận báo cáo' : 'Gửi khoảng 20:30 những ngày con có học'}>
              <CongTac bat={cd.baoCaoToi && !khach} nhan="Báo cáo tối" tat={khach} onDoi={(v) => void sua({ baoCaoToi: v })} />
            </Dong>
            <NhacTrenMay />
            {!khach && (
              <div className="flex flex-wrap items-center gap-3 py-2">
                <Link href={`/bao-cao/toi?be=${be.id}`} className="text-sm font-extrabold text-violet-700 underline">
                  Xem báo cáo hôm nay
                </Link>
                <button
                  type="button"
                  className="text-sm font-extrabold text-slate-600 underline"
                  onClick={() =>
                    void guiThuBaoCao(be.id)
                      .then((r) => setTin(r.mail ? 'Đã gửi vào email của bố mẹ và chuông thông báo.' : 'Đã gửi vào chuông thông báo (email chưa gửi được).'))
                      .catch((e: Error) => setTin(e.message))
                  }
                >
                  Gửi thử ngay
                </button>
                {tin && (
                  <span role="status" className="text-xs text-slate-600">
                    {tin}
                  </span>
                )}
              </div>
            )}
          </The>

          <The>
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-[15px] font-extrabold">Tuần học trên lớp</h2>
              <span className="text-sm font-extrabold text-teal-700">Tuần {tuan}</span>
            </div>
            <p className="text-sm text-slate-600">Bé Hay Học tự chuyển bài theo tuần của trường. Lớp học nhanh hay chậm hơn thì chỉnh ở đây.</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Lớp nhanh hay chậm hơn">
              {[-2, -1, 0, 1, 2].map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={cd.lechTuan === l}
                  onClick={() => void sua({ lechTuan: l })}
                  className={`min-h-10 rounded-xl px-3 text-sm font-bold ${cd.lechTuan === l ? 'bg-teal-700 text-white' : 'border border-slate-200 text-slate-600'}`}
                >
                  {l === 0 ? 'Đúng lịch' : l < 0 ? `Chậm ${-l} tuần` : `Nhanh ${l} tuần`}
                </button>
              ))}
            </div>
          </The>

          <TienBoCuaCon childId={be.id} ten={ten} />

          <GiaoBai ten={ten} cd={cd} bai={bai} tuan={tuan} onLuu={(baiGiao) => void sua({ baiGiao })} />

          <QuaThat childId={be.id} cd={cd} onLuu={(qua) => void sua({ qua })} />

          <TaiBaiTuan bai={bai} tuan={tuan} />

          <DuLieu be={be} cd={cd} khach={khach} onDongY={(beDongY) => void sua({ dongY: true, beDongY })} onXoa={() => {
            setKids((ds) => ds.filter((k) => k.id !== be.id));
            setChon(0);
          }} />
        </>
      )}
    </div>
  );
}

function GiaoBai({ ten, cd, bai, tuan, onLuu }: { ten: string; cd: CaiDat; bai: { toan: BaiTrenLop[]; tv: BaiTrenLop[] }; tuan: number; onLuu: (b: CaiDat['baiGiao']) => void }) {
  const [them, setThem] = useState('');
  const tatCa = [...bai.toan.map((b) => ({ ...b, mon: 'Toán' })), ...bai.tv.map((b) => ({ ...b, mon: 'Tiếng Việt' }))];
  const goiY = [baiCuaTuan(bai.toan, tuan), baiCuaTuan(bai.tv, tuan)].filter(Boolean) as BaiTrenLop[];
  const daGiao = new Set(cd.baiGiao.map((b) => b.lessonId));
  const giao = (b: BaiTrenLop) => !daGiao.has(b.id) && onLuu([...cd.baiGiao, { lessonId: b.id, title: b.title, href: b.href }]);
  const mau = ['bg-violet-50 text-violet-700', 'bg-pink-50 text-pink-700', 'bg-amber-50 text-amber-800'];

  return (
    <The>
      <h2 className="text-[15px] font-extrabold">Giao bài cho {ten}</h2>
      {cd.baiGiao.length ? (
        <ul className="flex flex-wrap gap-2">
          {cd.baiGiao.map((b, i) => (
            <li key={`${b.lessonId}-${i}`} className={`flex items-center gap-1 rounded-2xl py-1.5 pl-3 pr-1 text-sm font-bold ${mau[i % 3]}`}>
              {b.doneAt ? '✓ ' : ''}
              {b.title}
              <button type="button" aria-label={`Bỏ bài ${b.title}`} onClick={() => onLuu(cd.baiGiao.filter((_, j) => j !== i))} className="grid h-7 w-7 place-items-center rounded-full text-base">
                ×
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-500">Chưa giao bài nào.</p>
      )}
      {goiY.some((b) => !daGiao.has(b.id)) && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-500">Bài tuần {tuan}:</span>
          {goiY
            .filter((b) => !daGiao.has(b.id))
            .map((b) => (
              <button key={b.id} type="button" onClick={() => giao(b)} className="rounded-xl border border-teal-300 px-2 py-1 font-bold text-teal-800">
                + {b.title}
              </button>
            ))}
        </div>
      )}
      {tatCa.length > 0 && (
        <div className="flex gap-2">
          <label htmlFor="gd-them-bai" className="sr-only">
            Chọn bài để giao
          </label>
          <select id="gd-them-bai" value={them} onChange={(e) => setThem(e.target.value)} className="min-h-10 min-w-0 flex-1 rounded-xl border border-slate-200 px-2 text-sm">
            <option value="">Chọn bài khác…</option>
            {tatCa.map((b) => (
              <option key={b.id} value={b.id}>
                {b.mon} · {b.title}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={!them}
            onClick={() => {
              const b = tatCa.find((x) => String(x.id) === them);
              if (b) giao(b);
              setThem('');
            }}
            className="min-h-10 rounded-xl bg-slate-900 px-4 text-sm font-bold text-white disabled:opacity-40"
          >
            Giao
          </button>
        </div>
      )}
      <p className="text-xs text-slate-500">Bài bố mẹ giao hiện đầu tiên trong &quot;Học hôm nay&quot;.</p>
    </The>
  );
}

function QuaThat({ childId, cd, onLuu }: { childId: number; cd: CaiDat; onLuu: (q: Array<Omit<QuaBoMe, 'traoAt'> & { traoAt?: string | boolean }>) => void }) {
  const [ten, setTen] = useState('');
  const [sao, setSao] = useState('100');
  const daCo = getStarState(childId).earned;

  return (
    <The>
      <div className="flex items-baseline justify-between">
        <h2 className="text-[15px] font-extrabold text-pink-700">Quà thật bố mẹ hứa</h2>
        <span className="text-xs text-slate-500">Con đã kiếm {daCo} sao</span>
      </div>
      {cd.qua.map((q, i) => (
        <div key={q.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-bold">
            {q.title} · {q.stars} sao
          </span>
          {q.traoAt ? (
            <span className="font-bold text-green-700">Đã trao</span>
          ) : q.baoDuAt ? (
            <button type="button" onClick={() => onLuu(cd.qua.map((x, j) => (j === i ? { ...x, traoAt: true } : x)))} className="rounded-xl bg-green-700 px-3 py-1.5 font-bold text-white">
              Con báo đủ sao · Đã trao
            </button>
          ) : (
            <button type="button" onClick={() => onLuu(cd.qua.filter((_, j) => j !== i))} className="text-xs font-bold text-slate-500 underline">
              Bỏ
            </button>
          )}
        </div>
      ))}
      <form
        className="flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!ten.trim() || !Number(sao)) return;
          onLuu([...cd.qua, { id: '', title: ten.trim(), stars: Number(sao) }]);
          setTen('');
        }}
      >
        <label htmlFor="gd-qua-ten" className="sr-only">
          Tên quà
        </label>
        <input id="gd-qua-ten" value={ten} onChange={(e) => setTen(e.target.value)} placeholder="VD: Đi công viên cuối tuần" maxLength={80} className="min-h-10 min-w-0 flex-[2] rounded-xl border border-slate-200 px-3 text-sm" />
        <label htmlFor="gd-qua-sao" className="sr-only">
          Số sao cần
        </label>
        <input id="gd-qua-sao" value={sao} onChange={(e) => setSao(e.target.value.replace(/\D/g, '').slice(0, 5))} inputMode="numeric" className="min-h-10 w-20 rounded-xl border border-slate-200 px-3 text-sm" />
        <button type="submit" className="min-h-10 rounded-xl bg-pink-700 px-4 text-sm font-bold text-white">
          Thêm quà
        </button>
      </form>
      <p className="text-xs text-slate-500">Quà là việc thật bố mẹ làm cùng con — app không bán vật phẩm nào.</p>
    </The>
  );
}

function TaiBaiTuan({ bai, tuan }: { bai: { toan: BaiTrenLop[]; tv: BaiTrenLop[] }; tuan: number }) {
  const ds = [baiCuaTuan(bai.toan, tuan), baiCuaTuan(bai.toan, tuan + 1), baiCuaTuan(bai.tv, tuan), baiCuaTuan(bai.tv, tuan + 1)].filter((b, i, a): b is BaiTrenLop => !!b && a.findIndex((x) => x?.id === b.id) === i);
  const [tien, setTien] = useState<number | null>(null);
  const khoa = `bhh_tai_tuan_${tuan}`;
  const [xong, setXong] = useState(false);
  useEffect(() => {
    try {
      setXong(localStorage.getItem(khoa) === '1');
    } catch {
      /* bỏ qua */
    }
  }, [khoa]);
  const coSw = typeof navigator !== 'undefined' && 'serviceWorker' in navigator;

  return (
    <The className="flex-row items-center">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0 text-sky-700">
        <path d="M12 3v12M7 10l5 5 5-5" />
        <path d="M4 19h16" />
      </svg>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[15px] font-extrabold">{xong ? `Bài tuần ${tuan} đã tải về máy` : `Tải bài tuần ${tuan} về máy`}</span>
        <span className="text-xs text-slate-500">{ds.length} bài · học được khi không có mạng</span>
      </span>
      {xong ? (
        <span className="text-sm font-extrabold text-green-700">Sẵn sàng</span>
      ) : tien !== null ? (
        <span role="status" className="text-sm font-bold text-sky-700">
          {tien}/{ds.length}
        </span>
      ) : (
        <button
          type="button"
          disabled={!ds.length || !coSw}
          onClick={() => {
            setTien(0);
            void taiTruoc(ds.map((b) => b.href), setTien).then(() => {
              try {
                localStorage.setItem(khoa, '1');
              } catch {
                /* bỏ qua */
              }
              setXong(true);
              setTien(null);
            });
          }}
          className="min-h-10 rounded-xl bg-sky-700 px-3 text-sm font-bold text-white disabled:opacity-40"
        >
          Tải về
        </button>
      )}
    </The>
  );
}

function DuLieu({ be, cd, khach, onDongY, onXoa }: { be: Child; cd: CaiDat; khach: boolean; onDongY: (beDongY: boolean) => void; onXoa: () => void }) {
  const ten = be.nickname || be.fullName;
  const [xacNhan, setXacNhan] = useState('');
  const [hoiXoa, setHoiXoa] = useState(false);
  const [tai, setTai] = useState<string | null>(null);
  const [loi, setLoi] = useState('');
  const tuoi = be.age ?? (be.birthDate ? new Date().getFullYear() - new Date(be.birthDate).getFullYear() : undefined);

  return (
    <The>
      <h2 className="text-[15px] font-extrabold">Dữ liệu của con</h2>
      {cd.dongYAt ? (
        <p className="text-sm leading-relaxed text-slate-600">
          Bố mẹ{cd.beDongY ? ` và ${ten}` : ''} đã đồng ý ngày {new Date(cd.dongYAt).toLocaleDateString('vi-VN')}. Bé Hay Học chỉ dùng dữ liệu để chọn bài và báo cáo cho bố mẹ. Không quảng cáo, không bán dữ liệu.
        </p>
      ) : (
        <div className="flex flex-col gap-2 text-sm text-slate-700">
          <p>Bé Hay Học lưu bài con làm, điểm đọc và sao để chọn bài phù hợp và gửi báo cáo cho bố mẹ. Không quảng cáo, không bán dữ liệu.</p>
          {(tuoi ?? 7) >= 7 && <p>Con từ 7 tuổi: bố mẹ đọc đoạn trên cho con nghe và hỏi con có đồng ý không.</p>}
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => onDongY(false)} className="min-h-10 rounded-xl bg-slate-900 px-3 font-bold text-white">
              Bố mẹ đồng ý
            </button>
            {(tuoi ?? 7) >= 7 && (
              <button type="button" onClick={() => onDongY(true)} className="min-h-10 rounded-xl border border-slate-300 px-3 font-bold">
                Bố mẹ và con cùng đồng ý
              </button>
            )}
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-4">
        {!khach && (
          <button
            type="button"
            className="text-sm font-extrabold text-violet-700 underline"
            onClick={() =>
              void xuatDuLieu(be.id)
                .then((d) => setTai(URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' }))))
                .catch((e: Error) => setLoi(e.message))
            }
          >
            Tải dữ liệu
          </button>
        )}
        {tai && (
          <a href={tai} download={`du-lieu-${ten}.json`} className="text-sm font-extrabold text-green-700 underline">
            Lưu tệp dữ liệu
          </a>
        )}
        <button type="button" onClick={() => setHoiXoa(true)} className="text-sm font-extrabold text-pink-700 underline">
          Xoá dữ liệu của {ten}
        </button>
      </div>
      {hoiXoa && (
        <form
          className="flex flex-col gap-2 rounded-xl bg-rose-50 p-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (xacNhan.trim() !== ten) return;
            void xoaDuLieuBe(be.id)
              .then(onXoa)
              .catch((er: Error) => setLoi(er.message));
          }}
        >
          <label htmlFor="gd-xoa" className="text-sm font-bold text-rose-800">
            Xoá hẳn hồ sơ, bài làm, sao và cài đặt của {ten}. Không khôi phục được. Gõ &quot;{ten}&quot; để xác nhận:
          </label>
          <input id="gd-xoa" value={xacNhan} onChange={(e) => setXacNhan(e.target.value)} className="min-h-10 rounded-xl border border-rose-300 bg-white px-3" />
          <div className="flex gap-2">
            <button type="submit" disabled={xacNhan.trim() !== ten} className="min-h-10 rounded-xl bg-rose-700 px-4 font-bold text-white disabled:opacity-40">
              Xoá vĩnh viễn
            </button>
            <button type="button" onClick={() => setHoiXoa(false)} className="min-h-10 rounded-xl px-3 font-bold text-slate-600">
              Thôi
            </button>
          </div>
        </form>
      )}
      {loi && (
        <p role="alert" className="text-sm font-bold text-rose-700">
          {loi}
        </p>
      )}
    </The>
  );
}
