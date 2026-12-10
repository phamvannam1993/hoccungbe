// Bảng cộng trừ TỰ ĐIỀN trong phạm vi 10 — giống tấm poster treo tường (9 cột +1…+9 / −1…−9)
// nhưng ô để trống cho bé tự điền bằng bàn phím số. Phần thuần (không đụng window) để kiểm được
// bằng scripts/kiem-bang-cong.ts; lưu tiến độ theo bé nằm ở component.

export type PhepTD = 'cong' | 'tru';
/** kq: điền kết quả · thieu: điền số còn thiếu (số hạng / số trừ) · xem: chỉ xem như poster */
export type CheDoTD = 'kq' | 'thieu' | 'xem';
/** Ô nào bị ẩn: số thứ nhất, số thứ hai hay kết quả. */
export type ViTriAn = 'a' | 'b' | 'kq';

export type Dong = { a: number; b: number; kq: number; phep: PhepTD };

/** 9 cột: cột k (1…9) là các phép +k (0+k … (10−k)+k) hoặc −k (k−k … 10−k). Mỗi bảng 54 phép. */
export function cotTuDien(phep: PhepTD): Dong[][] {
  return Array.from({ length: 9 }, (_, i) => {
    const k = i + 1;
    const dong: Dong[] = [];
    if (phep === 'cong') for (let a = 0; a + k <= 10; a++) dong.push({ a, b: k, kq: a + k, phep });
    else for (let a = k; a <= 10; a++) dong.push({ a, b: k, kq: a - k, phep });
    return dong;
  });
}

/** Chế độ "số còn thiếu" ẩn xen kẽ số thứ nhất / số thứ hai theo vị trí — cố định để tải lại không đổi ô. */
export function viTriAn(cheDo: CheDoTD, cot: number, dong: number): ViTriAn {
  if (cheDo !== 'thieu') return 'kq';
  return (cot * 7 + dong * 3) % 2 ? 'a' : 'b';
}

export function giaTri(d: Dong, o: ViTriAn): number {
  return o === 'a' ? d.a : o === 'b' ? d.b : d.kq;
}

/** Khoá một ô trong sổ tiến độ: phép-chế độ-cột-dòng. */
export const khoaO = (phep: PhepTD, cheDo: CheDoTD, cot: number, dong: number) => `${phep}-${cheDo}-${cot}-${dong}`;

/** Ô trống kế tiếp sau ô (cot, dong), đi xuống hết cột rồi sang cột sau, quay vòng; hết ô trống → null. */
export function oKeTiep(phep: PhepTD, cheDo: CheDoTD, xong: Record<string, 1>, tu: { cot: number; dong: number } | null): { cot: number; dong: number } | null {
  const ds: { cot: number; dong: number }[] = [];
  cotTuDien(phep).forEach((c, cot) => c.forEach((_, dong) => ds.push({ cot, dong })));
  const i = tu ? ds.findIndex((x) => x.cot === tu.cot && x.dong === tu.dong) : -1;
  for (let j = 1; j <= ds.length; j++) {
    const x = ds[(i + j) % ds.length];
    if (!xong[khoaO(phep, cheDo, x.cot, x.dong)]) return x;
  }
  return null;
}

const SO_DOC = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];

/** Câu đọc cho bé nghe, chỗ trống đọc "mấy": "ba cộng mấy bằng bảy". */
export function cauDoc(d: Dong, o: ViTriAn): string {
  const x = (v: number, an: boolean) => (an ? 'mấy' : SO_DOC[v]);
  return `${x(d.a, o === 'a')} ${d.phep === 'cong' ? 'cộng' : 'trừ'} ${x(d.b, o === 'b')} bằng ${x(d.kq, o === 'kq')}`;
}

/** Sao thưởng: xong một cột 2 sao, xong cả bảng thêm 10 — mỗi mốc chỉ thưởng một lần. */
export const SAO_COT = 2;
export const SAO_CA_BANG = 10;
