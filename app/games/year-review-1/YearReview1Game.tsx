'use client';

// Trò "Ôn tập cuối năm lớp 1" (Toán 1 Chủ đề 9, Bài 38–40 và các bài Luyện tập chung): 5 màn trên khung chung.

import KhungTroChoi, { type PropsMan } from '../_khung/KhungTroChoi';
import { MAN, raCau, type Cau, type CauChoQua, type CauDao, type CauLeoThap, type CauSanHinh, type CauXeBuyt } from './data';
import { ManChoQua, ManDao, ManLeoThap, ManSanHinh, ManXeBuyt } from './Man';
import { BieuTuongMan } from './Tranh';

function veCau(cau: Cau, p: PropsMan<Cau>) {
  switch (cau.loai) {
    case 'leo-thap': return <ManLeoThap {...(p as PropsMan<CauLeoThap>)} cau={cau} />;
    case 'cho-qua': return <ManChoQua {...(p as PropsMan<CauChoQua>)} cau={cau} />;
    case 'xe-buyt': return <ManXeBuyt {...(p as PropsMan<CauXeBuyt>)} cau={cau} />;
    case 'san-hinh': return <ManSanHinh {...(p as PropsMan<CauSanHinh>)} cau={cau} />;
    case 'dao-kho-bau': return <ManDao {...(p as PropsMan<CauDao>)} cau={cau} />;
  }
}

export default function YearReview1Game() {
  return (
    <KhungTroChoi<Cau>
      khoaLuu="year-review-1:sao"
      tieuDe="Ôn tập cuối năm"
      nhanTrai="Toán 1 · Chủ đề 9"
      nhanPhai="Bài 38–40"
      man={MAN}
      raCau={raCau}
      veCau={veCau}
      bieuTuong={(ma) => <BieuTuongMan ma={ma} />}
      chao="Chọn một màn để ôn tập cuối năm nhé!"
    />
  );
}
