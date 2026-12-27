'use client';

import { createContext, useActionState, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { activateCode, checkOrder, createOrder, taoDonLienHe, type ActivateState, type OrderState } from '../actions';
import type { ShopInfo } from '../lib/types';
import { img } from '../lib/assets';
import PayosQR from './PayosQR';
import { authHref, getAccountToken, getAccountUser } from '../lib/account';
import { gaItem, trackBeginCheckout, trackPaymentInfo, trackPurchase, trackZaloClick, trackZaloView } from '../../lib/analytics';
import { useCaiDat } from '../../components/CaiDatProvider';
import { CONTACT, zaloLink } from '../../lib/contact';

/** months: thời hạn gói (1 = gói tháng, 12 = gói năm 'L2ALLY'). */
export type BuyTarget = { title: string; price: number; codePrefix: string; months?: number };

type ShopCtx = { openBuy: (t: BuyTarget) => void; openActivate: () => void };

const Ctx = createContext<ShopCtx>({ openBuy: () => {}, openActivate: () => {} });

export const useShop = () => useContext(Ctx);

export const formatVnd = (n: number) => `${n.toLocaleString('vi-VN')}đ`;

/** Thời hạn gói thường (khớp IQ_ACCESS_MONTHS ở api-hoccungbe). */
export const ACCESS_LABEL = '1 tháng';

/** Nhãn thời hạn: gói năm (khớp planOf ở api-hoccungbe) / gói tháng. */
export const accessLabel = (months = 1) => (months >= 12 ? '12 tháng' : ACCESS_LABEL);

/** dd/mm/yyyy theo giờ Việt Nam (server và trình duyệt ra cùng một chuỗi). */
export const formatDate = (ms: number) =>
  new Date(ms).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });

export default function ShopProvider({ shop, children }: { shop: ShopInfo; children: React.ReactNode }) {
  const [buy, setBuy] = useState<BuyTarget | null>(null);
  const { banTrenWeb } = useCaiDat();
  const [activate, setActivate] = useState(false);
  const openBuy = (t: BuyTarget) => {
    if (banTrenWeb) trackBeginCheckout(gaItem(t.codePrefix, t.title, t.price));
    else trackZaloView(`mua-${t.codePrefix}`);
    setBuy(t);
  };
  const toActivate = () => {
    setBuy(null);
    setActivate(true);
  };

  return (
    <Ctx.Provider value={{ openBuy, openActivate: () => setActivate(true) }}>
      {children}
      {buy && !banTrenWeb && <ContactModal shop={shop} target={buy} onClose={() => setBuy(null)} onActivate={toActivate} />}
      {buy && banTrenWeb && (
        <BuyModal
          shop={shop}
          target={buy}
          onClose={() => setBuy(null)}
          onActivate={toActivate}
        />
      )}
      {activate && <ActivateModal onClose={() => setActivate(false)} />}
    </Ctx.Provider>
  );
}

function Modal({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-[22px] bg-white p-6 pt-8 shadow-[0_6px_20px_rgba(0,0,0,0.1)] sm:rounded-[22px]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button type="button" onClick={onClose} className="absolute right-3 top-3" aria-label="Đóng">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img('icon_close_menu.png')} alt="" className="h-9 w-9" />
        </button>
        {children}
      </div>
    </div>
  );
}

/**
 * Không bán trên web (BAN_TREN_WEB tắt): giới thiệu gói rồi mời nhắn Zalo / Messenger. Không QR, không thanh toán
 * trên web — nhận tiền ngoài web. Đã đăng nhập thì vẫn ghi một đơn chờ duyệt (mã đơn đưa vào tin nhắn) để admin
 * duyệt ở /admin như thường; duyệt xong gói tự mở trên tài khoản, màn này tự cập nhật.
 */
function ContactModal({ shop, target, onClose, onActivate }: { shop: ShopInfo; target: BuyTarget; onClose: () => void; onActivate: () => void }) {
  const router = useRouter();
  const { ghiDonLienHe } = useCaiDat();
  const [user] = useState(() => getAccountUser());
  const [token] = useState(() => getAccountToken());
  const [don, setDon] = useState<{ code: string; status: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const goi = /^DL/.test(target.codePrefix);
  const zalo = shop.zalo || CONTACT.zalo;
  const spot = `mua-${target.codePrefix}`;
  const message =
    `Chào Bé Hay Học, mình muốn ${don ? 'đăng ký' : 'hỏi'} ${goi ? 'gói' : 'khóa'} "${target.title}"` +
    `${don ? `. Mã đơn: ${don.code}` : ''}${user?.email ? `. Tài khoản: ${user.email}` : ''}.`;

  // Mở hộp = ghi (hoặc lấy lại) đơn chờ duyệt của tài khoản cho gói này — chỉ khi bật GHI_DON_LIEN_HE.
  useEffect(() => {
    if (!token || !ghiDonLienHe) return;
    let alive = true;
    taoDonLienHe(target.codePrefix, token)
      .then((r) => alive && r.ok && setDon({ code: r.code, status: r.status }))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [token, target.codePrefix, ghiDonLienHe]);

  // Đơn đang chờ: admin duyệt là mở gói ngay trên màn này.
  const choDuyet = don?.status === 'pending' ? don.code : null;
  useEffect(() => {
    if (!choDuyet || !token) return;
    let alive = true;
    const timer = setInterval(() => {
      checkOrder(choDuyet, token)
        .then((r) => {
          if (!alive || !r.order || r.order.status === 'pending') return;
          setDon({ code: r.order.code, status: r.order.status });
          if (r.order.status === 'approved') {
            trackPurchase(r.order.code, gaItem(r.order.prefix, r.order.title, r.order.amount));
            router.refresh();
          }
        })
        .catch(() => {});
    }, POLL_MS);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [choDuyet, token, router]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <Modal onClose={onClose}>
      <p className="mr-8 rounded-[30px] bg-[#1ea3cf] py-2 text-center text-sm font-extrabold text-white">{goi ? 'GÓI TÀI LIỆU' : 'KHÓA HỌC'}</p>
      <h2 className="mt-4 text-xl font-black text-slate-800">{target.title}</h2>
      <p className="text-2xl font-black text-[#e34a4a]">
        {formatVnd(target.price)} <span className="text-base font-bold text-slate-500">/ {accessLabel(target.months)}</span>
      </p>
      <p className="mt-4 text-sm text-slate-700">
        Bố mẹ nhắn Bé Hay Học qua Zalo hoặc Messenger để được tư vấn và đăng ký {goi ? 'gói' : 'khóa học'}.
        {don ? null : (
          <>
            {' '}Đăng ký xong, Bé Hay Học kích hoạt {goi ? 'gói' : 'khóa học'} vào tài khoản của bố mẹ — chỉ cần{' '}
            <b>đăng nhập</b> là {goi ? 'in / tải được ngay' : 'bé học được ngay'}, không cần nhập mã.
          </>
        )}
      </p>
      {don?.status === 'approved' ? (
        <p className="mt-4 rounded-2xl bg-emerald-50 p-3 text-center text-sm font-bold text-emerald-700">
          🎉 Đơn {don.code} đã được duyệt — {goi ? 'gói đã mở, bố mẹ in / tải được ngay' : 'khóa học đã mở cho bé'}.
        </p>
      ) : don?.status === 'pending' ? (
        <p className="mt-4 rounded-2xl bg-amber-50 p-3 text-sm text-amber-800">
          Đã ghi đơn <b className="font-mono text-base">{don.code}</b> (chờ duyệt). Bố mẹ nhắn kèm mã đơn này; Bé Hay Học
          duyệt xong là {goi ? 'gói' : 'khóa học'} tự mở trên tài khoản, không cần nhập mã.
        </p>
      ) : !token && ghiDonLienHe ? (
        <p className="mt-4 text-sm text-slate-600">
          <a href={authHref('login')} className="font-bold text-sky-600 underline">Đăng nhập</a> trước để Bé Hay Học ghi đơn
          vào tài khoản của bố mẹ.
        </p>
      ) : null}
      <div className="mt-4 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50 p-3 text-sm text-slate-700">
        <p className="text-xs font-bold text-slate-500">TIN NHẮN GỢI Ý</p>
        <p className="mt-1">{message}</p>
        <button type="button" onClick={copy} className="mt-1 text-xs font-bold text-sky-600 underline">
          {copied ? 'Đã sao chép ✓' : 'Sao chép'}
        </button>
      </div>
      <a
        href={zaloLink(zalo)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackZaloClick(spot)}
        className="khv-btn-buy mt-4 block w-full text-center"
      >
        NHẮN ZALO {zalo}
      </a>
      <a
        href={CONTACT.messenger}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackZaloClick(`${spot}-messenger`)}
        className="khv-btn-active mt-3 block w-full px-4 text-center"
      >
        Nhắn Messenger
      </a>
      <button type="button" onClick={onActivate} className="mt-4 w-full text-center text-sm font-bold text-[#1d9bbd] underline">
        Đã có mã kích hoạt? Nhập mã
      </button>
    </Modal>
  );
}

/** Nội dung chuyển khoản = mã kích hoạt (mã cũ có gạch nối thì đổi sang dấu cách — nhiều ngân hàng bỏ "-"). */
const transferNote = (code: string) => code.replace(/-/g, ' ');

const POLL_MS = 10_000;
/** Có payOS (tự xác nhận) → kiểm tra dày hơn để khóa mở ngay sau khi chuyển khoản. */
const POLL_PAYOS_MS = 5_000;

function BuyModal({ shop, target, onClose, onActivate }: { shop: ShopInfo; target: BuyTarget; onClose: () => void; onActivate: () => void }) {
  const router = useRouter();
  // Modal chỉ mở khi bấm nút (không render ở server) nên đọc localStorage ngay được.
  const [token] = useState(() => getAccountToken());
  const [state, setState] = useState<OrderState | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const label = accessLabel(target.months);
  // Gói tài liệu in (mã DL…, mua ở /goi-tai-lieu) không phải khóa học
  const goi = /^DL/.test(target.codePrefix);
  const ten = goi ? 'gói tài liệu' : 'khóa học';

  // Bấm "Mua" → tạo (hoặc lấy lại) đơn chờ duyệt kèm mã kích hoạt.
  useEffect(() => {
    if (!token) return;
    let alive = true;
    createOrder(target.codePrefix, token)
      .then((r) => {
        if (!alive) return;
        setState(r);
        if (r.ok && r.order.status === 'pending') {
          const item = gaItem(target.codePrefix, r.order.title, r.order.amount);
          trackPaymentInfo(item, r.order.checkoutUrl || r.order.qrCode ? 'payos' : 'bank_transfer');
        }
        if (r.ok && r.order.status === 'approved') trackPurchase(r.order.code, gaItem(target.codePrefix, r.order.title, r.order.amount));
        // Có payOS → sang thẳng trang thanh toán payOS (thanh toán xong payOS đưa về site, PaymentReturn mở khóa).
        if (r.ok && r.order.status === 'pending' && r.order.checkoutUrl) window.location.assign(r.order.checkoutUrl);
      })
      .catch(() => alive && setState({ ok: false, message: 'Hệ thống đang bận, bố mẹ thử lại sau ít phút nhé.' }));
    return () => {
      alive = false;
    };
  }, [token, target.codePrefix]);

  const order = state?.ok ? state.order : null;
  const pending = order?.status === 'pending';

  // Đơn đang chờ: tự kiểm tra định kỳ, admin duyệt là mở khóa ngay.
  useEffect(() => {
    if (!pending || !order || !token) return;
    let alive = true;
    const timer = setInterval(() => {
      checkOrder(order.code, token)
        .then((r) => {
          if (!alive || !r.order || r.order.status === 'pending') return;
          setState({ ok: true, order: r.order });
          if (r.order.status === 'approved') {
            trackPurchase(r.order.code, gaItem(r.order.prefix, r.order.title, r.order.amount));
            setUnlocked(true);
            router.refresh();
          }
        })
        .catch(() => {});
    }, order.qrCode || order.checkoutUrl ? POLL_PAYOS_MS : POLL_MS);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [pending, order, token, router]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const header = (
    <>
      <p className="mr-8 rounded-[30px] bg-[#1ea3cf] py-2 text-center text-sm font-extrabold text-white">{goi ? 'MUA GÓI TÀI LIỆU' : 'MUA KHÓA HỌC'}</p>
      <h2 className="mt-4 text-xl font-black text-slate-800">{order?.title ?? target.title}</h2>
      <p className="text-2xl font-black text-[#e34a4a]">
        {formatVnd(order?.amount ?? target.price)} <span className="text-base font-bold text-slate-500">/ {label}</span>
      </p>
    </>
  );

  if (!token || (state && !state.ok && state.needLogin)) {
    return (
      <Modal onClose={onClose}>
        {header}
        <div className="mt-5 text-center">
          <p className="font-bold text-slate-700">{state && !state.ok ? state.message : `Bố mẹ đăng nhập tài khoản để mua ${ten} nhé.`}</p>
          <p className="mt-2 text-sm text-slate-500">{goi ? 'Gói tài liệu' : 'Khóa học'} gắn với tài khoản: đăng nhập trên điện thoại, máy tính bảng hay máy tính đều {goi ? 'in / tải' : 'học'} được.</p>
          <a href={authHref('login')} className="khv-btn-buy mt-5 block w-full">
            ĐĂNG NHẬP
          </a>
          <a href={authHref('register')} className="mt-3 block text-sm font-bold text-sky-600 underline">
            Chưa có tài khoản? Đăng ký miễn phí
          </a>
        </div>
      </Modal>
    );
  }

  if (!state || (state.ok && state.order.status === 'pending' && state.order.checkoutUrl)) {
    return (
      <Modal onClose={onClose}>
        {header}
        <p className="mt-6 flex items-center justify-center gap-2 text-center font-bold text-slate-600">
          <span className="khv-pulse inline-block h-2.5 w-2.5 rounded-full bg-sky-500" />
          {state ? 'Đang chuyển sang trang thanh toán payOS…' : 'Đang tạo đơn…'}
        </p>
        {state?.ok && state.order.checkoutUrl && (
          <a href={state.order.checkoutUrl} className="mt-4 block text-center text-sm font-bold text-sky-600 underline">
            Không tự chuyển? Bấm vào đây
          </a>
        )}
      </Modal>
    );
  }

  if (!state.ok || !order) {
    return (
      <Modal onClose={onClose}>
        {header}
        <p className="mt-5 rounded-2xl bg-rose-50 p-4 text-sm font-semibold text-rose-600">{!state.ok ? state.message : ''}</p>
      </Modal>
    );
  }

  if (order.status === 'approved') {
    return (
      <Modal onClose={onClose}>
        {header}
        <div className="mt-5 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img('icon_tab3.png')} alt="" className="mx-auto h-28" />
          <p className="mt-3 font-bold text-lime-700">
            🎉 Đã kích hoạt mã {order.code}
            {order.expiresAt ? `, bé học được đến hết ngày ${formatDate(Date.parse(order.expiresAt))}` : ''}.
          </p>
          <button type="button" onClick={onClose} className="khv-btn-buy mt-5 w-full">
            {unlocked ? 'Vào học ngay' : 'Đóng'}
          </button>
        </div>
      </Modal>
    );
  }

  if (order.status !== 'pending') {
    return (
      <Modal onClose={onClose}>
        {header}
        <p className="mt-5 rounded-2xl bg-rose-50 p-4 text-sm font-semibold text-rose-600">
          Đơn {order.code} {order.status === 'rejected' ? 'chưa được duyệt' : 'đã hủy'}
          {order.adminNote ? `: ${order.adminNote}` : '.'} Bố mẹ liên hệ Zalo {shop.zalo} để được hỗ trợ nhé.
        </p>
      </Modal>
    );
  }

  const note = transferNote(order.code);

  // payOS: QR + trang thanh toán; tiền về là khóa tự mở (không cần admin).
  if (order.qrCode || order.checkoutUrl) {
    return (
      <Modal onClose={onClose}>
        {header}
        <div className="mt-4 flex flex-col items-center rounded-2xl bg-slate-50 p-4 text-center">
          {order.qrCode && <PayosQR value={order.qrCode} size={200} />}
          <p className="mt-3 text-sm font-bold text-slate-700">Quét mã bằng app ngân hàng bất kỳ — đã điền sẵn số tiền và nội dung.</p>
          <p className="mt-1 text-xs text-slate-500">
            Nội dung chuyển khoản: <b className="font-mono text-sky-700">{note}</b> (cũng là mã kích hoạt)
          </p>
          {order.checkoutUrl && (
            <a href={order.checkoutUrl} target="_blank" rel="noopener noreferrer" className="khv-btn-active mt-4 block w-full px-4 text-center">
              Mở trang thanh toán payOS
            </a>
          )}
        </div>
        <p className="mt-4 text-center text-sm text-slate-600">
          Chuyển khoản xong, {ten} <b>tự mở trong vài giây</b> — {goi ? 'dùng' : 'học'} {label} tính từ lúc kích hoạt (còn hạn thì cộng nối tiếp). Không cần gửi ảnh chuyển khoản.
        </p>
        <p className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-amber-50 py-2 text-sm font-bold text-amber-700">
          <span className="khv-pulse inline-block h-2 w-2 rounded-full bg-amber-500" /> Đang chờ thanh toán…
        </p>
        <p className="mt-3 text-center text-xs text-slate-400">
          Cần hỗ trợ? Zalo{' '}
          <a href={`https://zalo.me/${shop.zalo}`} target="_blank" rel="noreferrer" className="font-bold text-sky-600 underline">
            {shop.zalo}
          </a>
        </p>
      </Modal>
    );
  }

  const qr = `https://img.vietqr.io/image/${shop.bankId}-${shop.accountNumber}-compact2.png?amount=${order.amount}&addInfo=${encodeURIComponent(note)}&accountName=${encodeURIComponent(shop.accountName)}`;

  return (
    <Modal onClose={onClose}>
      {header}
      <ol className="mt-4 space-y-3 text-sm text-slate-700">
        <li>
          <b>Bước 1.</b> Quét mã QR (đã điền sẵn số tiền và nội dung) hoặc chuyển khoản:
          <div className="mt-2 flex gap-3 rounded-2xl bg-slate-50 p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qr} alt="Mã QR chuyển khoản" className="h-32 w-32 shrink-0 rounded-xl bg-white object-contain" />
            <div className="min-w-0 space-y-1 text-[13px]">
              <p>
                Ngân hàng: <b>{shop.bankName}</b>
              </p>
              <p>
                Số TK: <b>{shop.accountNumber}</b>
              </p>
              <p>
                Chủ TK: <b>{shop.accountName}</b>
              </p>
              <p>
                Số tiền: <b>{formatVnd(order.amount)}</b>
              </p>
            </div>
          </div>
          <div className="mt-2 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50 p-3 text-center">
            <p className="text-xs font-bold text-slate-500">NỘI DUNG CHUYỂN KHOẢN (cũng là mã kích hoạt)</p>
            <p className="mt-1 font-mono text-lg font-black tracking-wider text-sky-700">{note}</p>
            <button type="button" onClick={() => copy(note)} className="mt-1 text-xs font-bold text-sky-600 underline">
              {copied ? 'Đã sao chép ✓' : 'Sao chép'}
            </button>
          </div>
        </li>
        <li>
          <b>Bước 2.</b> Chờ admin xác nhận tiền về. Duyệt xong mã được kích hoạt và {ten} <b>tự mở</b> trên tài khoản, {goi ? 'dùng' : 'học'} {label} tính
          từ lúc kích hoạt. Cần nhanh hơn, bố mẹ gửi ảnh chuyển khoản qua Zalo{' '}
          <a href={`https://zalo.me/${shop.zalo}`} target="_blank" rel="noreferrer" className="font-bold text-sky-600 underline">
            {shop.zalo}
          </a>
          .
        </li>
      </ol>
      <p className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-amber-50 py-2 text-sm font-bold text-amber-700">
        <span className="khv-pulse inline-block h-2 w-2 rounded-full bg-amber-500" /> Đang chờ duyệt…
      </p>
      <button type="button" onClick={onActivate} className="mt-4 w-full text-center text-sm font-bold text-[#1d9bbd] underline">
        Tôi đã có mã kích hoạt khác
      </button>
    </Modal>
  );
}

function ActivateModal({ onClose }: { onClose: () => void }) {
  const [state, action, pending] = useActionState<ActivateState, FormData>(activateCode, null);
  // Modal chỉ mở khi bấm nút (không render ở server) nên đọc localStorage ngay được.
  const [token] = useState(() => getAccountToken());
  const [user] = useState(() => getAccountUser());

  return (
    <Modal onClose={onClose}>
      <p className="mr-8 rounded-[30px] bg-[#1ea3cf] py-2 text-center text-sm font-extrabold text-white">KÍCH HOẠT KHÓA HỌC</p>
      {state?.ok ? (
        <div className="mt-6 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img('icon_tab3.png')} alt="" className="mx-auto h-32" />
          <p className="mt-3 font-bold text-lime-700">{state.message}</p>
          <button type="button" onClick={onClose} className="khv-btn-buy mt-6 w-full">
            Vào học ngay
          </button>
        </div>
      ) : !token || state?.needLogin ? (
        <div className="mt-5 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img('icon_lock.png')} alt="" className="mx-auto h-20" />
          <p className="mt-3 font-bold text-slate-700">
            {state?.needLogin ? state.message : 'Bố mẹ đăng nhập tài khoản để nhập mã nhé.'}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Mã kích hoạt được gắn với tài khoản: đăng nhập trên điện thoại, máy tính bảng hay máy tính đều học được.
          </p>
          <a href={authHref('login')} className="khv-btn-buy mt-5 block w-full">
            ĐĂNG NHẬP
          </a>
          <a href={authHref('register')} className="mt-3 block text-sm font-bold text-sky-600 underline">
            Chưa có tài khoản? Đăng ký miễn phí
          </a>
        </div>
      ) : (
        <form action={action} className="mt-5">
          <input type="hidden" name="token" value={token} />
          <label htmlFor="khv-code" className="text-sm font-bold text-slate-600">
            Nhập mã kích hoạt
          </label>
          <input
            id="khv-code"
            name="code"
            autoFocus
            autoComplete="off"
            placeholder="VD: K7M3QX"
            className="mt-2 h-14 w-full rounded-[14px] border-[3px] border-[#e4e3e3] px-4 text-center text-lg font-black uppercase tracking-wider outline-none focus:border-[#45aeff]"
          />
          {state && !state.ok && <p className="mt-2 text-sm font-semibold text-rose-500">{state.message}</p>}
          <button
            type="submit"
            disabled={pending}
            className="khv-btn-buy mt-4 w-full disabled:opacity-60"
          >
            {pending ? 'Đang kiểm tra…' : 'KÍCH HOẠT'}
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">
            Kích hoạt cho tài khoản <b>{user?.email ?? user?.fullName ?? 'đang đăng nhập'}</b>. Mỗi mã dùng cho 1 tài khoản, học được theo thời hạn của gói ({ACCESS_LABEL} hoặc 12 tháng).
          </p>
        </form>
      )}
    </Modal>
  );
}
