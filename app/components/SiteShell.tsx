'use client';
import { usePathname } from 'next/navigation';
import { useCallback, useState } from 'react';
import SiteHeader from './edu/SiteHeader';
import Footer from './edu/Footer';
import BottomNav from './edu/BottomNav';
import MobileMenu from './edu/MobileMenu';
import Mascot from './edu/Mascot';
import FloatingActions from './FloatingActions';
import GiaDinhNen from './gia-dinh/GiaDinhNen';
import SaoBayLen from './edu/SaoBayLen';
import DonChoThanhToan from './gia-dinh/DonChoThanhToan';
import { useCaiDat } from './CaiDatProvider';

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { banTrenWeb } = useCaiDat();
  // Trang Menu của điện thoại (nút ba gạch trên header). Ghi nhớ trang đã mở menu → sang trang khác là tự đóng.
  const [menuAt, setMenuAt] = useState<string | null>(null);
  const menuOpen = menuAt === pathname;
  const closeMenu = useCallback(() => setMenuAt(null), []);
  const toggleMenu = () => setMenuAt(menuOpen ? null : pathname);
  const isAdmin = pathname.startsWith('/admin');
  // Quiz play pages: /[lessonSlug]/[exercise] — two segments, second is bai-tap-*
  const segments = pathname.split('/').filter(Boolean);
  // Trang làm bài: /[lessonSlug]/bai-tap-* HOẶC /[lessonSlug]/[slug]-{de|trung-binh|nang-cao}.html
  const isQuizPlay =
    segments.length === 2 &&
    (segments[1].startsWith('bai-tap') || /-(de|trung-binh|nang-cao)(\.html)?$/.test(segments[1]));
  // Phiếu bài tập IN ra giấy (/phieu-bai-tap/{lessonSlug}/{muc} hoặc /on-cau-sai/…)
  // → không kèm header/footer. Nhưng hub /phieu-bai-tap và /phieu-bai-tap/lop/… là
  // trang duyệt bình thường → vẫn cần header/footer.
  const isWorksheet =
    (segments[0] === 'phieu-bai-tap' && segments.length >= 2 && segments[1] !== 'lop') ||
    // Phiếu tập viết: /luyen-viet-chu-dep/{bộ} là tờ giấy để in, hub thì không.
    (segments[0] === 'luyen-viet-chu-dep' && segments.length >= 2);
  // Bản in của gói tài liệu (/goi-tai-lieu/{gói}) cũng in ra giấy; trang danh sách gói vẫn có header/footer.
  const isPackPrint = segments[0] === 'goi-tai-lieu' && segments.length >= 2;
  // Khu bán khóa học /khoa-hoc-iq có giao diện riêng, không dùng header/footer chung.
  const isStandaloneShop = segments[0] === 'khoa-hoc-iq';
  if (isAdmin || isWorksheet || isPackPrint) return <>{children}</>;
  // Khu Toán IQ: cụm nút nổi chỉ ở trang bán /khoa-hoc-iq — trang bản đồ khóa có cột mua bên phải (nút nổi
  // sẽ che nút Mua / Kích hoạt), trang bài học cần trọn màn hình.
  if (isStandaloneShop)
    return (
      <>
        {children}
        {segments.length === 1 && <FloatingActions />}
      </>
    );
  return (
    <>
      <SiteHeader menuOpen={menuOpen} onMenu={toggleMenu} />
      {/* pb-24 trên mobile để thanh điều hướng dưới không che nội dung.
          Trang làm bài tự chừa bên trong nền gradient của nó → tránh lòi nền teal của body. */}
      <main className={`min-h-screen ${isQuizPlay ? '' : 'pb-24 lg:pb-0'}`}>{children}</main>
      {/* Trang làm bài: bỏ footer để bé thấy trọn bài, không phải cuộn qua footer dài */}
      {!isQuizPlay && <Footer />}
      <BottomNav menuOpen={menuOpen} onMenu={toggleMenu} />
      <MobileMenu open={menuOpen} onClose={closeMenu} />
      {!isQuizPlay && <Mascot />}
      {!isQuizPlay && <FloatingActions />}
      <GiaDinhNen />
      <SaoBayLen />
      {!isQuizPlay && banTrenWeb && <DonChoThanhToan />}
    </>
  );
}
