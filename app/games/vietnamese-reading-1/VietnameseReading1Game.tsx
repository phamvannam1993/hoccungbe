'use client';

// "Vần khó và đọc hiểu" — Tiếng Việt 1 kỳ 2 (phần 1): vần khó, đọc hiểu, đọc to, chính tả. Bảy màn, mỗi màn 5 câu.

import KhungTroChoi from '../_khung/KhungTroChoi';
import { MAN, raCau, type Cau } from './data';
import { ManBeDoc, ManCauCa, ManCong, ManDocDoan, ManGhep, ManNgheVan, ManNgheViet } from './Man';
import { BieuTuongMan } from './Tranh';
import type { PropsMan } from '../_khung/KhungTroChoi';

function veCau(cau: Cau, p: PropsMan<Cau>) {
  switch (cau.loai) {
    case 'ghep-van': return <ManGhep {...p} cau={cau} />;
    case 'cau-ca': return <ManCauCa {...p} cau={cau} />;
    case 'nghe-van': return <ManNgheVan {...p} cau={cau} />;
    case 'doc-doan': return <ManDocDoan {...p} cau={cau} />;
    case 'be-doc': return <ManBeDoc {...p} cau={cau} />;
    case 'nghe-viet': return <ManNgheViet {...p} cau={cau} />;
    case 'cong-chinh-ta': return <ManCong {...p} cau={cau} />;
  }
}

export default function VietnameseReading1Game() {
  return (
    <KhungTroChoi<Cau>
      khoaLuu="vietnamese-reading-1:sao"
      tieuDe="Vần khó và đọc hiểu"
      nhanTrai="Tiếng Việt 1 · Kỳ 2"
      nhanPhai="Vần khó, đọc, chính tả"
      man={MAN}
      raCau={raCau}
      veCau={veCau}
      bieuTuong={BieuTuongMan}
    />
  );
}
