'use client';

// "Số đến 100" — Chủ đề 5 Toán 1 (Bài 21–23). 6 màn trên khung chung (app/games/_khung): chọn màn, Hổ đọc đề,
// gợi ý 3 mức, sao, 3 bậc Dễ – Vừa – Khó. Khoá lưu giữ nguyên 'so-den-100:sao' để bé không mất sao cũ.

import KhungTroChoi from '../_khung/KhungTroChoi';
import { MAN, raCau, type Cau } from './data';
import { ManBangSo, ManBoQue, ManCaSau, ManEch, ManTheDoc, ManToaTau } from './Man';
import { BieuTuongMan } from './Tranh';

export default function Number100Game() {
  return (
    <KhungTroChoi<Cau>
      khoaLuu="so-den-100:sao"
      tieuDe="Số đến 100"
      nhanTrai="Toán 1 · Chủ đề 5"
      nhanPhai="Bài 21–23"
      man={MAN}
      raCau={raCau}
      bieuTuong={(ma) => <BieuTuongMan ma={ma} />}
      veCau={(cau, p) => {
        switch (cau.loai) {
          case 'bo-que': return <ManBoQue {...p} cau={cau} />;
          case 'the-doc': return <ManTheDoc {...p} cau={cau} />;
          case 'ca-sau': return <ManCaSau {...p} cau={cau} />;
          case 'toa-tau': return <ManToaTau {...p} cau={cau} />;
          case 'bang-so': return <ManBangSo {...p} cau={cau} />;
          case 'ech-nhay': return <ManEch {...p} cau={cau} />;
        }
      }}
    />
  );
}
