import Link from 'next/link';
import Image from 'next/image';

/**
 * "Xem bé học thế nào": ảnh chụp THẬT màn hình bài học (public/assets/images/trang-chu/, chụp từ behayhoc.com
 * 11/12/2026, ẩn nút nổi) — phụ huynh thấy bên trong bài học trước khi bấm, thay vì chỉ đọc danh sách link.
 * Đổi bài: chụp lại ảnh cùng tên, hoặc thêm phần tử vào BAI.
 */
const BAI = [
  {
    href: '/vong-tron-am',
    anh: '/assets/images/trang-chu/vong-tron-am-van.jpg',
    mon: 'Tiếng Việt · Mẫu giáo – lớp 1',
    ten: 'Vòng tròn âm vần',
    mo: 'Chạm vào từng ô để nghe đọc và tập đánh vần, có hình minh họa cho từng tiếng.',
    mau: '#db2777',
    viTri: 'object-center',
  },
  {
    href: '/xem-dong-ho',
    anh: '/assets/images/trang-chu/xem-dong-ho.jpg',
    mon: 'Toán · Lớp 1 – 5',
    ten: 'Xem đồng hồ – kéo kim',
    mo: 'Bé kéo kim bằng tay, đọc giờ và chọn đáp án; mức khó tăng dần theo lớp.',
    mau: '#2563eb',
    viTri: 'object-center',
  },
  {
    href: '/dat-tinh',
    anh: '/assets/images/trang-chu/dat-tinh-roi-tinh.jpg',
    mon: 'Toán · Lớp 1 – 5',
    ten: 'Đặt tính rồi tính',
    mo: 'Điền từng chữ số như làm trên giấy, có ô nhớ; máy chấm từng cột và chỉ ra chỗ sai.',
    mau: '#7c3aed',
    viTri: 'object-top',
  },
];

export default function HomeXemBeHoc() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 py-5 sm:px-6" aria-labelledby="xem-be-hoc-h">
      <div className="rounded-3xl border-4 border-violet-200 bg-white p-4 sm:p-8" style={{ boxShadow: '0 8px 30px rgba(124,58,237,0.15)' }}>
        <p className="kid-display mb-0.5 text-[11px] font-black uppercase tracking-widest text-violet-500">👀 Xem trước</p>
        <h2 id="xem-be-hoc-h" className="kid-display text-xl font-black text-slate-900 sm:text-3xl">
          Bé học trên Bé Hay Học trông thế nào?
        </h2>
        <p className="mt-1 text-sm text-slate-600">Ảnh chụp thật từ bài học — bấm vào là bé thử được ngay, không cần đăng ký.</p>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {BAI.map((b) => (
            <Link
              key={b.href}
              href={b.href}
              className="group flex flex-col overflow-hidden rounded-3xl border-2 bg-white kid-card-hover"
              style={{ borderColor: `${b.mau}55`, boxShadow: `0 4px 0 ${b.mau}33` }}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-50">
                <Image
                  src={b.anh}
                  alt={`Màn hình bài ${b.ten} trên Bé Hay Học`}
                  fill
                  sizes="(min-width: 640px) 380px, 100vw"
                  className={`object-cover ${b.viTri} transition-transform duration-300 group-hover:scale-105`}
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[11px] font-black uppercase tracking-wide" style={{ color: b.mau }}>
                  {b.mon}
                </p>
                <h3 className="kid-display mt-0.5 text-lg font-black text-slate-900">{b.ten}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600">{b.mo}</p>
                <span
                  className="kid-display mt-3 w-fit rounded-full px-4 py-1.5 text-sm font-black text-white"
                  style={{ background: b.mau, boxShadow: `0 3px 0 ${b.mau}99` }}
                >
                  ▶ Cho bé thử ngay
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
