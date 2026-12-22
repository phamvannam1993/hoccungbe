// Toán lớp 2 — 5 đề giữa kì 1 chép từ "5 ĐỀ THI GIỮA HỌC KÌ 1 LỚP 2.pdf" (Mathx.vn).
// 20 đề cuối học kì 1 tự soạn ở de-toan-hk1.ts.
// Hình vẽ cắt từ bản PDF (public/thi-lop-2). Đáp án phép tính tự tính; đáp án đếm hình đếm tay từ hình vẽ.
// Câu không có đáp án xác định (vẽ hình, "Số 57 là kết quả của phép tính …" không có lựa chọn…) để phần viết, không chấm.

import { cmp, ds, kq } from '../thi-lop-1/giai';
import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';

const I = (n: string) => `/thi-lop-2/${n}`;
const dep = (s: string) => s.replace(/ - /g, ' − ');

/** "74 - 38 + 27" → "74 − 38 + 27 = [[n:63]]" */
const tinh = (e: string) => `${dep(e)} = [[n:${kq(e)}]]`;
/** So sánh có đơn vị: "37kg + 4kg ? 40kg" (đơn vị chỉ để hiện). */
const ss = (item: string) => {
  const bo = item.replace(/\s*(kg|cm|dm|lít|l)\b/g, '');
  const [a, b] = bo.split('?');
  const x = kq(a);
  const y = kq(b);
  const [l, r] = item.split('?');
  return `${dep(l.trim())} [[C:${x === y ? '=' : x < y ? '<' : '>'}]] ${dep(r.trim())}`;
};

const mc = (q: string, opts: string[], ans: string | number, cols?: number): RawBlock => ({ t: 'mc', q, opts, ans, cols: cols ?? (opts.some((o) => o.length > 18) ? (opts.some((o) => o.length > 34) ? 1 : 2) : Math.min(opts.length, 4)) });
const dt = (...e: string[]): RawBlock => ({ t: 'cols', items: e.map((x) => `${x} = ${kq(x)}`) });
const ln = (items: string[], cols = 2): RawBlock => ({ t: 'lines', cols, items });
const img = (src: string, w = 240): RawBlock => ({ t: 'img', src: I(src), w });
const viet = (dong = 2): RawBlock => ({ t: 'viet', dong });
const hinh = (src: string, w: number, blocks: RawBlock[]): RawBlock => ({ t: 'row', widths: ['3fr', '2fr'], cols: [blocks, [img(src, w)]] });
const B = (title: string, diem: number | undefined, blocks: RawBlock[]): RawBai => ({ title, diem, blocks });
const tuDo = (title: string, dong = 2): RawBai => ({ title, diem: 0, blocks: [viet(dong)] });

const gk = (n: number, desc: string, bai: RawBai[]): RawPhieu => ({
  slug: `toan-lop-2-giua-ki-1-de-${n}`,
  title: `Đề thi giữa kì 1 – Toán lớp 2 – Đề ${n}`,
  description: desc,
  mon: 'toan',
  kieu: 'giua-ki',
  head: ['ĐỀ THI ÔN TẬP GIỮA KÌ 1 – TOÁN LỚP 2', `ĐỀ SỐ ${n}`, ' 2'],
  thoiGian: 40,
  bai,
});

/* ───────────── 5 đề giữa kì 1 ───────────── */

export const DE_GK: RawPhieu[] = [
  gk(1, 'Bài toán nhiều hơn, so sánh có đơn vị kg – cm, tính, đọc – viết số, đổi dm – cm.', [
    B('Câu 1. Giải bài toán theo tóm tắt sau:', 1, [ln(['Đoạn MN: 27cm.', 'Đoạn PQ hơn đoạn MN: 6cm.', `Vậy đoạn PQ = [[n:${27 + 6}]] cm.`], 1)]),
    B('Câu 2. Điền dấu <, >, = thích hợp vào chỗ chấm:', 1, [ln(['37kg + 4kg ? 40kg', '23kg + 18kg ? 43kg', '35cm - 12cm ? 20cm + 13cm', '35kg + 16kg ? 41kg'].map(ss))]),
    B('Câu 3. Tính:', 1, [ln(['37 + 23', '45 + 26', '91 - 11', '64 - 2'].map(tinh), 4)]),
    B('Câu 4. Đọc số sau:', 1, [ln(['25: [[w:hai mươi lăm|hai lăm]]'], 1)]),
    B('Câu 5. Viết số thích hợp vào chỗ chấm:', 1, [ln(['a) Tám mươi bảy: [[n:87]]', 'b) Hai mươi tư: [[n:24]]'])]),
    B('Câu 6. Chọn đáp án đúng:', 1, [mc('5 chục hơn 2 chục số đơn vị là:', ['3', '20', '30'], '30', 3)]),
    B('Câu 7. Tìm số a thích hợp thỏa mãn: 53 > a9 > 48', 1, [ln(['Vậy chữ số a là: [[n:4]]'], 1)]),
    B('Câu 8. 2dm 3cm = … cm.', 1, [ln(['2dm 3cm = [[n:23]] cm'], 1)]),
    tuDo('Câu 9. Số 57 là kết quả của phép tính: … (viết một phép tính có kết quả bằng 57)', 1),
    B('Câu 10. Điền dấu thích hợp (<, >, =) vào chỗ …', 1, [ln([cmp('17 + 3 ? 18 + 2')], 1)]),
  ]),
  gk(2, 'So sánh biểu thức, chọn phép tính đúng, bài toán nhiều hơn – ít hơn, đếm hình, đổi dm – cm.', [
    B('Câu 1. Điền dấu thích hợp (>, <, =) vào chỗ …', 1, [ln([cmp('14 + 56 ? 85 - 15')], 1)]),
    // Đề gốc có 2 phép tính đúng (37 + 53 = 90 và 32 + 25 = 57) → đổi sang Đúng/Sai cho từng phép tính
    B('Câu 2. Phép tính nào đúng, phép tính nào sai? (Đúng ghi Đ, sai ghi S)', 1, [ln(['96 - 24 = 54', '37 + 53 = 90', '32 + 25 = 57', '70 - 18 = 68'].map(ds))]),
    B('Câu 3. Phúc nặng 36kg. Phúc nhẹ hơn Hồng 9kg.', 1, [ln([`Vậy cân nặng của Hồng là: [[n:${36 + 9}]] kg.`], 1)]),
    B('Câu 4. Một người mua hai loại bút, trong đó có 36 bút xanh. Số bút đỏ nhiều hơn số bút xanh là 7 cái.', 1, [ln([`Vậy tổng số bút người đó mua là: [[n:${36 + 36 + 7}]] cái.`], 1)]),
    B('Câu 5. Hình dưới đây:', 1, [hinh('gk-d2-c5', 260, [ln(['Có [[n:2]] hình tam giác.', 'Có [[n:4]] hình tứ giác.'], 1)])]),
    B('Câu 6. Tính:', 1, [ln(['42 + 46', '95 - 13', '28 + 42', '67 - 15'].map(tinh), 4)]),
    B('Câu 7. Chọn đáp án đúng: Phép tính có kết quả bằng 89 là:', 1, [mc('', ['65 + 25', '78 + 22', '52 + 37', '47 + 43'], '52 + 37')]),
    B('Câu 8. Kết quả của phép tính:', 1, [ln([tinh('96 - 24')], 1)]),
    B('Câu 9. Điền số thích hợp vào chỗ chấm:', 1, [ln([tinh('24 + 52'), '18cm + 12cm = [[n:30]] cm'])]),
    B('Câu 10. Viết các số vào dấu …', 1, [ln(['a) 3dm = [[n:30]] cm.', 'b) 40cm = [[n:4]] dm'])]),
  ]),
  gk(3, 'Bài toán ngắn hơn – cao hơn, so sánh dãy tính, tìm chữ số, đếm hình tam giác, số liền trước.', [
    B('Câu 1. Thước kẻ màu đỏ dài 40cm, thước kẻ màu xanh ngắn hơn thước kẻ màu đỏ 15cm.', 1, [ln([`Vậy độ dài của thước kẻ màu xanh là: [[n:${40 - 15}]] cm.`], 1)]),
    B('Câu 2. Điền dấu thích hợp vào chỗ chấm:', 1, [ln([cmp('15 + 75 - 10 ? 65 - 23 + 15')], 1)]),
    B('Câu 3. Bạn Bình cao 81cm, Nam cao hơn Bình 7cm.', 1, [ln([`Vậy chiều cao của Nam là: [[n:${81 + 7}]] cm.`], 1)]),
    B('Câu 4. Tính:', 1, [ln(['23 + 8', '32 + 9', '67 - 17', '95 - 4'].map(tinh), 4)]),
    B('Câu 5. Thay các chữ cái A, B, C bằng các chữ số thích hợp:', 1, [ln(['a) 5A + 36 = 91  →  A = [[n:5]]', 'b) 45 + B7 = 9C  →  B = [[n:4]], C = [[n:2]]'], 1)]),
    B('Câu 6. Hình vẽ bên có số hình tam giác là: … hình.', 1, [hinh('gk-d3-c6', 260, [ln(['Có [[n:11]] hình tam giác.'], 1)])]),
    B('Câu 7. Trong các số: 94, 93, 96, 59. Số liền trước số 95 là:', 1, [ln(['[[n:94]]'], 1)]),
    B('Câu 8. Số tròn chục nhỏ hơn 32 là (lớn nhất):', 1, [ln(['[[n:30]]'], 1)]),
    B('Câu 9. Kết quả của phép trừ 57kg − 11kg − 4kg là:', 1, [ln([`[[n:${57 - 11 - 4}]] kg`], 1)]),
    B('Câu 10. Kết quả của phép cộng 33 + 5 là:', 1, [ln(['[[n:38]]'], 1)]),
  ]),
  gk(4, 'Bài toán ít hơn – tổng, tính có đơn vị kg – lít, đếm hình chữ nhật, đổi cm – dm, số lẻ.', [
    B('Câu 1. Lớp 2A có 26 học sinh nữ, số học sinh nam ít hơn số học sinh nữ 5 bạn. Cô giáo tặng mỗi bạn một phần quà trung thu.', 1, [ln([`a) Lớp 2A có số học sinh nam là: [[n:${26 - 5}]] học sinh.`, `b) Cô giáo đã tặng số phần quà cho cả lớp là: [[n:${26 + 21}]] phần quà.`], 1)]),
    B('Câu 2. Tính:', 1, [ln(['47 + 22', '69 - 25', '58 + 12'].map(tinh), 3)]),
    B('Câu 3. Điền số thích hợp vào chỗ chấm.', 1, [ln([`a) 17kg + 20kg − 13kg = [[n:${17 + 20 - 13}]] kg.`, `b) 24kg + 19kg − 11kg = [[n:${24 + 19 - 11}]] kg.`])]),
    B('Câu 4. Hình dưới đây có số hình chữ nhật là:', 1, [hinh('gk-d4-c4', 240, [ln(['[[n:8]] hình chữ nhật.'], 1)])]),
    B('Câu 5. 95 lít − 2 lít − 53 lít = … lít.', 1, [ln([`[[n:${95 - 2 - 53}]] lít`], 1)]),
    B('Câu 6. 25 + 2 < … < 35 − 2. Số tròn chục cần điền vào chỗ chấm là:', 1, [ln(['[[n:30]]'], 1)]),
    B('Câu 7. Điền vào chỗ chấm:', 1, [ln(['54cm = [[n:5]] dm [[n:4]] cm.'], 1)]),
    B('Câu 8. 23kg + 7kg + 8kg = … kg.', 1, [ln([`[[n:${23 + 7 + 8}]] kg`], 1)]),
    B('Câu 9. Chọn đáp án đúng: 52 là kết quả của phép tính:', 1, [mc('', ['43 + 11', '5 + 7', '27 + 25', '22 + 32'], '27 + 25')]),
    B('Câu 10. Số lẻ liền sau của 17 là:', 1, [ln(['[[n:19]]'], 1)]),
  ]),
  gk(5, 'Bài toán tổng – nhiều hơn, so sánh, đặt tính, đếm hình tứ giác, phép cộng có chữ số còn thiếu.', [
    B('Câu 1. Bao gạo to cân nặng 25kg, bao gạo bé cân nặng 10kg.', 1, [ln([`Vậy cả hai bao gạo cân nặng số ki-lô-gam là: [[n:${25 + 10}]] kg.`], 1)]),
    B('Câu 2. Điền dấu thích hợp (<; >; =) vào chỗ chấm:', 1, [ln(['85 + 7 - 32 ? 97', '96 lít - 22 lít - 24 lít ? 60 lít'].map(ss))]),
    B('Câu 3. Đặt tính rồi tính:', 1, [dt('37 + 32', '96 - 45', '81 - 30', '67 + 25')]),
    B('Câu 4. Tùng phụ mẹ hái bưởi mang ra chợ bán. Tùng hái được 15 quả, mẹ hái được nhiều hơn Tùng 6 quả.', 1, [ln([`Vậy số quả bưởi mẹ hái được là: [[n:${15 + 6}]] quả bưởi.`], 1)]),
    B('Câu 5. 27 + 23 < … < 52 + 14. Số tròn chục cần điền vào chỗ chấm là:', 1, [ln(['[[n:60]]'], 1)]),
    B('Câu 6. Hình vẽ dưới đây có số hình tứ giác là:', 1, [hinh('gk-d5-c6', 200, [ln(['[[n:5]] hình tứ giác.'], 1)])]),
    B('Câu 7. Kết quả của phép tính 26 + 38 − 13 là:', 1, [ln([`[[n:${26 + 38 - 13}]]`], 1)]),
    B('Câu 8. Chữ số cần điền vào chỗ … để được phép tính đúng 53 + 2… = 82 là:', 1, [ln(['[[n:9]]'], 1)]),
    B('Câu 9. 2dm 3cm = … cm.', 1, [ln(['[[n:23]] cm'], 1)]),
    B('Câu 10. 32cm + 2cm + 5cm = …', 1, [ln([`[[n:${32 + 2 + 5}]] cm`], 1)]),
  ]),
];
