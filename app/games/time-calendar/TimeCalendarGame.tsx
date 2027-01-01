'use client';

// "Giờ và lịch" — Chủ đề 8 Toán 1 (Bài 34–37): xem giờ đúng, việc trong ngày, hôm qua – ngày mai,
// các ngày trong tuần, xem lịch tháng 5. Khung chung lo trang chọn màn, Hổ đọc đề, gợi ý và sao.

import KhungTroChoi from '../_khung/KhungTroChoi';
import { MAN, raCau, type Cau } from './data';
import { veCau } from './Man';
import { BieuTuongMan } from './Tranh';

export default function TimeCalendarGame() {
  return (
    <KhungTroChoi<Cau>
      khoaLuu="time-calendar:sao"
      tieuDe="Giờ và lịch"
      nhanTrai="Toán 1 · Chủ đề 8"
      nhanPhai="Bài 34–37"
      man={MAN}
      raCau={raCau}
      veCau={veCau}
      bieuTuong={BieuTuongMan}
    />
  );
}
