'use client';

// "Tiếng Anh lớp 1 kỳ 2" — Global Success 1, Unit 9–16. Mỗi Unit một màn, mỗi màn 5 câu.
// Đề là câu tiếng Anh, Hổ đọc bằng giọng Anh; lời nhắc, lời khen bằng tiếng Việt.

import KhungTroChoi, { type PropsMan } from '../_khung/KhungTroChoi';
import { speakSequence } from '../../components/edu/utils/speech';
import { MAN, raCau, type Cau } from './data';
import { ManChu, ManCuaHang, ManGau, ManHo, ManKe, ManKhay, ManNha, ManSoThu } from './Man';
import { BieuTuongMan } from './Tranh';

function veCau(cau: Cau, p: PropsMan<Cau>) {
  switch (cau.loai) {
    case 'u9-clocks': return <ManKe {...p} cau={cau} />;
    case 'u10-monkey': return <ManSoThu {...p} cau={cau} />;
    case 'u11-bus': return <ManChu {...p} cau={cau} />;
    case 'u12-lemons': return <ManHo {...p} cau={cau} />;
    case 'u13-noodles': return <ManKhay {...p} cau={cau} />;
    case 'u14-turtle': return <ManCuaHang {...p} cau={cau} />;
    case 'u15-hand': return <ManGau {...p} cau={cau} />;
    case 'u16-windows': return <ManNha {...p} cau={cau} />;
  }
}

export default function EnglishTerm2Game() {
  return (
    <KhungTroChoi<Cau>
      khoaLuu="english-term2-1:sao"
      tieuDe="Tiếng Anh lớp 1 kỳ 2"
      nhanTrai="Tiếng Anh 1 · Kỳ 2"
      nhanPhai="Unit 9–16"
      man={MAN}
      raCau={raCau}
      veCau={veCau}
      bieuTuong={(ma) => <BieuTuongMan ma={ma} />}
      chao="Chọn một Unit để chơi nhé! Mỗi màn có 5 câu tiếng Anh."
      doc={(c) => speakSequence(c.doc)}
    />
  );
}
