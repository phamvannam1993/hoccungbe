import { bang, chon, chonNhieu, chonO, dien, dungSai, noi, tiaSo, xep, type Bai } from '../kieu';
import { anh, bangSo, C, muiTen, tiaVe, type OBang } from '../ve';

/* Bài 23. Bảng các số từ 1 đến 100 — Chặng 1: đọc bảng, số 100 · Chặng 2: hàng, cột, đếm thêm · Chặng 3: vận dụng, nâng cao. */

/** Một đoạn bảng số (10 cột) từ `tu`, `hang` hàng; `doi` đổi ô theo số (null = ô trống, {to} = tô vàng, {chu} = chữ cái). */
const doanBang = (tu: number, hang: number, doi: Record<number, OBang> = {}, y = 8, ch = 30) =>
  bangSo(15, y, 10, 29, ch, Array.from({ length: hang * 10 }, (_, i) => (tu + i in doi ? doi[tu + i] : tu + i)));

export default {
  so: 23,
  ten: 'Bài 23: Bảng các số từ 1 đến 100',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    dien(1, 'Các ô A, B, C trong bảng là số mấy? A = ___, B = ___, C = ___', [7, 16, 20], {
      hinh: { h: 80, ve: doanBang(1, 2, { 7: { t: '', chu: 'A' }, 16: { t: '', chu: 'B' }, 20: { t: '', chu: 'C' } }) },
      giai: 'Hàng trên là 1 đến 10, hàng dưới là 11 đến 20: A = 7, B = 16, C = 20.',
    }),
    dien(1, 'Số liền sau của 99 là ___.', [100], {
      hinh: { h: 90, ve: tiaVe(16, 296, 34, 95, 100, 1, { 100: '?' }) },
      giai: '99 thêm 1 là 100 (một trăm).',
    }),
    chon(1, 'Số 100 đọc là:', ['mười mươi', 'một không không', 'một trăm', 'một linh linh'], 2, {
      giai: 'Số 100 đọc là "một trăm".',
    }),
    chonO(1, 'Chạm vào tất cả các số tròn chục trong bảng.', Array.from({ length: 50 }, (_, i) => i + 1), [9, 19, 29, 39, 49], {
      cot: 10,
      giai: 'Các số tròn chục nằm ở cột cuối: 10, 20, 30, 40, 50.',
    }),
    dungSai(1, 'Trong bảng số, đi xuống 1 hàng thì số tăng thêm 10.', true, {
      hinh: { h: 80, ve: doanBang(31, 2, { 34: { t: 34, to: true }, 44: { t: 44, to: true } }) + muiTen(116, 30, 116, 46, C.red) },
      giai: 'Đúng. Ví dụ 34 ở trên, ngay dưới là 44: 34 thêm 10 là 44.',
    }),
    tiaSo(1, 'Bấm vào các số còn thiếu trên tia số.', 90, 100, 1, [92, 95, 99], {
      giai: 'Đếm thêm 1 từ 90: 90, 91, 92, …, 99, 100.',
    }),
    dien(1, 'Bảng các số từ 1 đến 100 có ___ hàng, mỗi hàng có 10 số.', [10], {
      giai: 'Mỗi hàng 10 số: 1–10, 11–20, …, 91–100. Có 10 hàng.',
    }),
    noi(1, 'Nối số với cách đọc.', [['100', 'một trăm'], ['45', 'bốn mươi lăm'], ['91', 'chín mươi mốt'], ['64', 'sáu mươi tư']], {
      giai: '100 là một trăm, 45 là bốn mươi lăm, 91 là chín mươi mốt, 64 là sáu mươi tư.',
    }),
    chon(1, 'Ô có dấu ? nằm ngay dưới số 36. Ô đó là số mấy?', ['26', '35', '37', '46'], 3, {
      hinh: { h: 110, ve: doanBang(21, 3, { 36: { t: 36, to: true }, 46: { t: '?', chu: '?' } }) },
      giai: 'Ngay dưới một số là số hơn nó 10: 36 thêm 10 là 46.',
    }),
    xep(1, 'Xếp các số theo thứ tự từ bé đến lớn.', ['9', '90', '99', '100'], {
      giai: '9 có một chữ số, 90 và 99 có hai chữ số (90 < 99), 100 lớn nhất.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dien(2, 'Trong bảng, ô bên trái số 58 là ___, ô bên phải số 58 là ___.', [57, 59], {
      hinh: { h: 50, ve: doanBang(51, 1, { 57: null, 58: { t: 58, to: true }, 59: null }) },
      giai: 'Bên trái là số liền trước (57), bên phải là số liền sau (59).',
    }),
    dien(2, 'Ô ngay trên số 73 là ___, ô ngay dưới số 73 là ___.', [63, 83], {
      hinh: { h: 110, ve: doanBang(61, 3, { 63: null, 73: { t: 73, to: true }, 83: null }) },
      giai: 'Ô trên kém 10: 73 bớt 10 là 63. Ô dưới hơn 10: 73 thêm 10 là 83.',
    }),
    chonO(2, 'Chạm vào các số có chữ số hàng chục là 4.', Array.from({ length: 30 }, (_, i) => 31 + i), [9, 10, 11, 12, 13, 14, 15, 16, 17, 18], {
      cot: 10,
      giai: 'Số có hàng chục là 4: 40, 41, 42, 43, 44, 45, 46, 47, 48, 49.',
    }),
    chonO(2, 'Chạm vào các số có hai chữ số giống nhau.', Array.from({ length: 50 }, (_, i) => 51 + i), [4, 15, 26, 37, 48], {
      cot: 10,
      giai: 'Các số có hai chữ số giống nhau: 55, 66, 77, 88, 99. Chúng nằm trên một đường chéo.',
    }),
    dien(2, 'Đếm thêm 10: 7, 17, 27, ___, ___', [37, 47], {
      giai: 'Mỗi lần thêm 10 (xuống 1 hàng trong bảng): 27, 37, 47.',
    }),
    dien(2, 'Đếm lùi: 64, 63, 62, ___, ___', [61, 60], {
      giai: 'Mỗi lần bớt 1: 62, 61, 60.',
    }),
    bang(2, 'Điền số vào mảnh bảng số.', ['Cột 1', 'Cột 2', 'Cột 3'], [['34', null, '36'], [null, '45', null]], [35, 44, 46], {
      giai: 'Hàng trên: 34, 35, 36. Hàng dưới hơn hàng trên 10: 44, 45, 46.',
    }),
    chon(2, 'Thỏ đứng ở ô 25, mỗi lần nhảy xuống 1 hàng. Nhảy 2 lần thì thỏ tới ô số mấy?', ['27', '35', '45', '52'], 2, {
      hinh: { h: 126, ve: anh('rabbit', 15 + 4 * 29, 0, 29, 30) + doanBang(21, 3, { 25: { t: 25, to: true } }, 32) },
      giai: 'Nhảy xuống 1 hàng là thêm 10: 25 → 35 → 45.',
    }),
    dungSai(2, 'Số 100 là số có hai chữ số.', false, {
      giai: 'Sai. Số 100 có ba chữ số: 1, 0, 0.',
    }),
    chon(2, 'Số liền trước của 100 là:', ['10', '90', '99', '101'], 2, {
      giai: 'Số liền trước là số bớt đi 1: 100 bớt 1 là 99.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    chonO(3, 'Bé đứng ở ô 12, mỗi bước đi xuống 1 hàng cho tới ô 52. Chạm vào các ô bé đi qua (kể cả ô 12 và 52).', Array.from({ length: 50 }, (_, i) => 11 + i), [1, 11, 21, 31, 41], {
      cot: 10,
      giai: 'Mỗi bước xuống thêm 10: 12, 22, 32, 42, 52.',
    }),
    dien(3, 'Từ 1 đến 99 có ___ số tròn chục.', [9], {
      giai: 'Các số tròn chục: 10, 20, 30, 40, 50, 60, 70, 80, 90. Có 9 số.',
    }),
    dien(3, 'Từ 30 đến 40 có ___ số (kể cả 30 và 40).', [11], {
      giai: '30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40: đếm được 11 số.',
    }),
    chonO(3, 'Chạm vào các số có chữ số hàng đơn vị là 5.', Array.from({ length: 50 }, (_, i) => i + 1), [4, 14, 24, 34, 44], {
      cot: 10,
      giai: 'Các số có hàng đơn vị là 5: 5, 15, 25, 35, 45. Chúng cùng nằm ở cột thứ 5.',
    }),
    dien(3, 'Mảnh bảng số bị rách. Ô A ở ngay dưới số 67, ô B ở bên phải ô A. A = ___, B = ___', [77, 78], {
      hinh: { w: 200, h: 100, ve: bangSo(40, 6, 3, 40, 30, [66, 67, 68, 76, { t: '', chu: 'A' }, { t: '', chu: 'B' }, 86, 87, 88]) },
      giai: 'Ngay dưới 67 là 77 (thêm 10). Bên phải 77 là 78 (thêm 1).',
    }),
    chon(3, 'Số nằm ở hàng thứ 5, cột thứ 3 của bảng số là:', ['34', '35', '43', '53'], 2, {
      giai: 'Hàng thứ 5 là các số từ 41 đến 50. Cột thứ 3 của hàng đó là 43.',
    }),
    xep(3, 'Xếp các số theo thứ tự từ lớn đến bé.', ['100', '91', '19', '10', '1'], {
      giai: '100 lớn nhất; 91 > 19 > 10; 1 bé nhất.',
    }),
    chonNhieu(3, 'Chọn tất cả các số nằm giữa 46 và 52 (lớn hơn 46 và bé hơn 52).', ['45', '47', '50', '52', '51', '40'], [1, 2, 4], {
      giai: 'Các số lớn hơn 46 và bé hơn 52: 47, 48, 49, 50, 51. Trong các lựa chọn có 47, 50, 51.',
    }),
    dien(3, 'Trong bảng các số từ 1 đến 100, số lớn nhất là ___, số bé nhất là ___.', [100, 1], {
      giai: 'Bảng bắt đầu từ 1 và kết thúc ở 100.',
    }),
    dungSai(3, 'Trong bảng số, các số ở cùng một cột có cùng chữ số hàng đơn vị.', true, {
      hinh: { h: 110, ve: doanBang(11, 3, { 13: { t: 13, to: true }, 23: { t: 23, to: true }, 33: { t: 33, to: true } }) },
      giai: 'Đúng. Ví dụ cột thứ 3 có 13, 23, 33: đều có hàng đơn vị là 3.',
    }),
  ],
} satisfies Bai;
