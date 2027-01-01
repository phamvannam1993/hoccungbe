'use client';

// "Viết câu và kể chuyện" — Tiếng Việt 1 kỳ 2: điền âm vần, xếp câu, hoàn thành câu, giỏ từ ngữ,
// xếp tranh kể chuyện, tô chữ hoa. Trang chọn màn, Hổ đọc đề, gợi ý và sao do khung chung lo.

import KhungTroChoi from '../_khung/KhungTroChoi';
import { MAN, raCau, type Cau } from './data';
import { ManDien, ManGio, ManHoanThanh, ManKe, ManToChu, ManXep } from './Man';
import { BieuTuongMan } from './Tranh';

export default function VietnameseWriting1Game() {
  return (
    <KhungTroChoi<Cau>
      khoaLuu="vietnamese-writing-1:sao"
      tieuDe="Viết câu và kể chuyện"
      nhanTrai="Tiếng Việt 1 · Kỳ 2"
      nhanPhai="Viết câu, vốn từ, kể chuyện"
      man={MAN}
      raCau={raCau}
      bieuTuong={(ma) => <BieuTuongMan ma={ma} />}
      veCau={(cau, p) => {
        switch (cau.loai) {
          case 'dien-am-van': return <ManDien {...p} cau={cau} />;
          case 'xep-cau': return <ManXep {...p} cau={cau} />;
          case 'hoan-thanh-cau': return <ManHoanThanh {...p} cau={cau} />;
          case 'gio-tu': return <ManGio {...p} cau={cau} />;
          case 'ke-chuyen': return <ManKe {...p} cau={cau} />;
          case 'to-chu-hoa': return <ManToChu {...p} cau={cau} />;
        }
      }}
    />
  );
}
