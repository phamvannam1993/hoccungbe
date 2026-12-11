export type SoLieu = { so: string; nhan: string; mau: string };

/**
 * Dải số liệu ngay dưới hero — trả lời "trang này có gì" bằng con số thật (đếm ở HomePage),
 * thay cho chỗ đối thủ đặt "+15 triệu trẻ / giải thưởng". Không có số người dùng thì không bịa.
 */
export default function HomeSoLieu({ items }: { items: SoLieu[] }) {
  if (!items.length) return null;
  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 pt-4 sm:px-6" aria-label="Bé Hay Học có gì">
      <div className="rounded-3xl bg-white px-3 py-4 shadow-sm ring-1 ring-slate-100 sm:px-6 sm:py-5">
        <ul className="grid grid-cols-2 gap-y-4 sm:grid-cols-4 sm:divide-x sm:divide-slate-100">
          {items.map((x) => (
            <li key={x.nhan} className="px-2 text-center">
              <p className="kid-display text-2xl font-black leading-none sm:text-4xl" style={{ color: x.mau }}>
                {x.so}
              </p>
              <p className="mt-1.5 text-[12px] font-bold leading-tight text-slate-600 sm:text-sm">{x.nhan}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-slate-100 pt-3 text-center text-[13px] font-bold text-slate-700 sm:text-sm">
          🎁 Học thử miễn phí · không cần đăng ký · dùng được trên điện thoại, máy tính bảng, máy tính
        </p>
      </div>
    </section>
  );
}
