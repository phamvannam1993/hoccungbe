// Mọi tờ đề Tiếng Anh lớp 1–5 (chữ thô + đã biên dịch) — dùng chung cho các script tạo nghe / tải ảnh / kiểm tra.
import { compile, type RawPhieu } from '../../app/thi-lop-1/kieu';
import { DE_TA_L1 } from '../../app/thi-lop-1/de-tieng-anh';
import { DE_TA_L2 } from '../../app/thi-lop-2/de-tieng-anh';
import { DE_TA_L3 } from '../../app/thi-lop-3/de-tieng-anh';
import { DE_TA_L4 } from '../../app/thi-lop-4/de-tieng-anh';
import { DE_TA_L5 } from '../../app/thi-lop-5/de-tieng-anh';

export const DE_THO: { lop: number; de: RawPhieu[] }[] = [
  { lop: 1, de: DE_TA_L1 },
  { lop: 2, de: DE_TA_L2 },
  { lop: 3, de: DE_TA_L3 },
  { lop: 4, de: DE_TA_L4 },
  { lop: 5, de: DE_TA_L5 },
];

/** Chọn lớp bằng biến LOP=3 (mặc định mọi lớp). */
export const chonLop = () => {
  const lop = process.env.LOP ? process.env.LOP.split(',').map(Number) : null;
  return DE_THO.filter((x) => !lop || lop.includes(x.lop));
};

export const bienDich = (de: RawPhieu[]) => de.map(compile);
