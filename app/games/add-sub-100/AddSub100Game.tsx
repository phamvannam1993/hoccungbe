'use client';

// "Cộng trừ đến 100" — Chủ đề 7 Toán 1 (Bài 29–33): cộng, trừ không nhớ trong phạm vi 100. 7 màn, mỗi màn 5 câu.
// Khung chung (chọn màn, Hổ đọc đề, gợi ý 3 mức, sao) ở app/games/_khung.

import KhungTroChoi from '../_khung/KhungTroChoi';
import { MAN, raCau, type Cau } from './data';
import { ManBongBay, ManCanBang, ManCotTinh, ManHuKeo, ManThapCong, ManThemQue, ManTronChuc } from './Man';
import { BieuTuongMan, DinhNghiaMau } from './Tranh';

export default function AddSub100Game() {
  return (
    <>
      <DinhNghiaMau />
      <KhungTroChoi<Cau>
        khoaLuu="add-sub-100:sao"
        tieuDe="Cộng trừ đến 100"
        nhanTrai="Toán 1 · Chủ đề 7"
        nhanPhai="Bài 29–33"
        man={MAN}
        raCau={raCau}
        bieuTuong={(ma) => <BieuTuongMan ma={ma} />}
        veCau={(cau, p) => {
          switch (cau.loai) {
            case 'them-que': return <ManThemQue {...p} cau={cau} />;
            case 'tron-chuc': return <ManTronChuc {...p} cau={cau} />;
            case 'cot-tinh': return <ManCotTinh {...p} cau={cau} />;
            case 'hu-keo': return <ManHuKeo {...p} cau={cau} />;
            case 'bong-bay': return <ManBongBay {...p} cau={cau} />;
            case 'thap-cong': return <ManThapCong {...p} cau={cau} />;
            case 'can-bang': return <ManCanBang {...p} cau={cau} />;
          }
        }}
      />
    </>
  );
}
