/* Thẻ mời vào Đấu trường ở cột phải trang khoá học. */
import Image from 'next/image';
import Link from 'next/link';

export default function TheDauTruong({ slug }: { slug: string }) {
  return (
    <Link
      href={`/thi-dau-1-1?khoa=${encodeURIComponent(slug)}`}
      className="group block rounded-3xl border-4 border-violet-300 p-4 transition hover:-translate-y-0.5"
      style={{ background: 'linear-gradient(135deg, #7c4dff, #4ECDC4)', boxShadow: '0 6px 0 #5b21b6' }}
    >
      <div className="flex items-center gap-3">
        <div className="relative h-14 w-20 shrink-0">
          <Image src="/games/knowledge-race/assets/car-red.svg" alt="" width={56} height={34} unoptimized className="absolute left-0 top-0" />
          <Image src="/games/knowledge-race/assets/car-blue.svg" alt="" width={56} height={34} unoptimized className="absolute right-0 bottom-0 transition group-hover:translate-x-1" />
        </div>
        <div className="min-w-0 text-white">
          <p className="text-[11px] font-black uppercase tracking-widest text-white/85 kid-display">Đấu trường</p>
          <p className="text-lg font-black kid-display leading-tight">Đua 1 đấu 1 với bạn cùng lớp</p>
          <p className="text-xs text-white/90">Mỗi trận vài câu, trả lời đúng là xe chạy lên.</p>
        </div>
      </div>
      <span className="mt-3 block rounded-2xl bg-white py-2 text-center text-base font-black kid-display text-violet-700">Vào trận ngay</span>
    </Link>
  );
}
