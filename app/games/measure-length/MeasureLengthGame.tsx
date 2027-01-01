'use client';

// "Đo độ dài" — Chủ đề 6 Toán 1 (Bài 25–28). Dùng khung chung: trang chọn màn, Hổ đọc đề, 5 câu mỗi màn, sao.

import KhungTroChoi, { type PropsMan } from '../_khung/KhungTroChoi';
import { MAN, raCau, type Cau } from './data';
import { ManButChi, ManDoan, ManKepGiay, ManRuyBang, ManThuoc } from './Man';
import { BieuTuongMan } from './Tranh';

function veCau(cau: Cau, p: PropsMan<Cau>) {
  switch (cau.loai) {
    case 'but-chi': return <ManButChi {...p} cau={cau} />;
    case 'kep-giay': return <ManKepGiay {...p} cau={cau} />;
    case 'thuoc-sau': return <ManThuoc {...p} cau={cau} />;
    case 'doan-do': return <ManDoan {...p} cau={cau} />;
    case 'ruy-bang': return <ManRuyBang {...p} cau={cau} />;
  }
}

export default function MeasureLengthGame() {
  return (
    <KhungTroChoi<Cau>
      khoaLuu="measure-length:sao"
      tieuDe="Đo độ dài"
      nhanTrai="Toán 1 · Chủ đề 6"
      nhanPhai="Bài 25–28"
      man={MAN}
      raCau={raCau}
      veCau={veCau}
      bieuTuong={(ma) => <BieuTuongMan ma={ma} />}
    />
  );
}
