import { bang, chon, chonNhieu, chonO, dien, dungSai, ghep, noi, xep, type Bai } from '../kieu';
import { anh, C, chu, hangAnh, khung10, tachSo } from '../ve';

/* Bài 38. Ôn tập các số và phép tính trong phạm vi 10 — Chặng 1: đếm, cộng trừ có hình · Chặng 2: tìm số, bài toán · Chặng 3: vận dụng, nâng cao. */

/** Gạch chéo lên ảnh ở góc (x, y), cỡ `co`. */
const gach = (x: number, y: number, co: number) => `<line x1="${x + 4}" y1="${y + 4}" x2="${x + co - 4}" y2="${y + co - 4}" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`;

export default {
  so: 38,
  ten: 'Bài 38: Ôn tập các số và phép tính trong phạm vi 10',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    dien(1, 'Có ___ con vịt.', [7], {
      hinh: { h: 120, ve: hangAnh('duck', 7, 4, 70, 6, 44, 8) },
      giai: 'Đếm: hàng trên 4 con, hàng dưới 3 con. 4 và 3 là 7 con vịt.',
    }),
    chon(1, '3 + 4 = ?', ['6', '7', '8', '1'], 1, {
      hinh: { h: 100, ve: hangAnh('orange', 3, 3, 24, 30, 32, 4) + chu(152, 58, '+', { s: 34, w: 800, a: 'middle' }) + hangAnh('orange', 4, 4, 172, 30, 32, 4) },
      giai: '3 quả cam thêm 4 quả cam là 7 quả cam: 3 + 4 = 7.',
    }),
    dien(1, '9 − 5 = ___', [4], {
      hinh: {
        h: 110,
        ve: Array.from({ length: 9 }, (_, i) => anh('balloon', 10 + i * 34, 10, 32, 64) + (i >= 4 ? gach(10 + i * 34, 22, 32) : '')).join('') + chu(160, 100, 'Bay mất 5 quả bóng', { s: 13, a: 'middle', c: C.mute }),
      },
      giai: 'Có 9 quả bóng, bay mất 5 quả, còn lại 4 quả: 9 − 5 = 4.',
    }),
    noi(1, 'Nối phép tính với kết quả.', [['2 + 3', '5'], ['6 + 2', '8'], ['10 − 4', '6'], ['9 − 0', '9']], {
      giai: '2 + 3 = 5; 6 + 2 = 8; 10 − 4 = 6; 9 − 0 = 9 (trừ đi 0 thì giữ nguyên).',
    }),
    chon(1, 'Số lớn nhất trong các số 6, 9, 3, 7 là:', ['6', '3', '7', '9'], 3, {
      giai: 'Đếm từ 1 đến 10, số 9 đứng sau cùng trong các số đã cho nên lớn nhất.',
    }),
    dien(1, '8 gồm 5 và ___.', [3], {
      hinh: { h: 140, ve: tachSo(160, 6, 8, 5, '?') },
      giai: '5 thêm 3 là 8, nên 8 gồm 5 và 3.',
    }),
    dungSai(1, '4 + 5 = 5 + 4', true, {
      giai: 'Đúng. Đổi chỗ hai số trong phép cộng, kết quả không đổi: cùng bằng 9.',
    }),
    chonO(1, 'Chạm vào các quả bóng có kết quả bằng 6.', ['3 + 3', '2 + 5', '6 − 0', '8 − 2', '4 + 1', '10 − 5'].map((t) => ({ anh: 'balloon', t })), [0, 2, 3], {
      cot: 3, kieu: 'vat',
      giai: '3 + 3 = 6; 6 − 0 = 6; 8 − 2 = 6. Còn 2 + 5 = 7; 4 + 1 = 5; 10 − 5 = 5.',
    }),
    xep(1, 'Xếp các số theo thứ tự từ bé đến lớn.', ['2', '5', '7', '10'], {
      giai: 'Đếm từ bé đến lớn: 2, 5, 7, 10.',
    }),
    dien(1, 'Cần thêm ___ chấm nữa để đầy khung 10.', [4], {
      hinh: { h: 80, ve: khung10(95, 14, 6, 26) },
      giai: 'Khung có 6 chấm. 6 thêm 4 là 10, nên cần thêm 4 chấm.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dien(2, 'Số nào điền vào chỗ trống? 5 + ___ = 9', [4], {
      giai: '5 thêm 4 là 9, nên số cần điền là 4.',
    }),
    dien(2, '___ − 3 = 7', [10], {
      giai: 'Số nào bớt 3 còn 7? 7 thêm 3 là 10, nên số cần điền là 10.',
    }),
    chon(2, 'Điền dấu: 3 + 5 ... 9', ['>', '<', '='], 1, {
      giai: '3 + 5 = 8, mà 8 < 9.',
    }),
    dien(2, 'Có 6 con chim đậu trên cành, 2 con bay đi. Còn lại ___ con chim.', [4], {
      hinh: { h: 110, ve: Array.from({ length: 6 }, (_, i) => anh('bird', 8 + i * 51, 20, 48) + (i >= 4 ? gach(8 + i * 51, 20, 48) : '')).join('') },
      giai: '6 con bớt 2 con còn 4 con: 6 − 2 = 4.',
    }),
    dien(2, 'Có 4 con gà mẹ và 5 con gà con. Có tất cả ___ con gà.', [9], {
      hinh: { h: 120, ve: hangAnh('hen', 4, 4, 10, 30, 56, 8) + hangAnh('chick', 5, 5, 10, 92, 24, 6) },
      giai: '4 con gà mẹ và 5 con gà con: 4 + 5 = 9 con gà.',
    }),
    bang(2, 'Điền kết quả phép cộng vào bảng (số ở cột đầu cộng với số ở hàng đầu).', ['+', '1', '2', '3'], [['4', null, null, null], ['5', null, null, null]], [5, 6, 7, 6, 7, 8], {
      giai: '4 + 1 = 5, 4 + 2 = 6, 4 + 3 = 7; 5 + 1 = 6, 5 + 2 = 7, 5 + 3 = 8.',
    }),
    chon(2, 'Phép tính nào có kết quả lớn nhất?', ['2 + 6', '9 − 2', '5 + 4', '10 − 3'], 2, {
      giai: '2 + 6 = 8; 9 − 2 = 7; 5 + 4 = 9; 10 − 3 = 7. Lớn nhất là 5 + 4 = 9.',
    }),
    dungSai(2, '7 − 7 = 7', false, {
      giai: 'Sai. Một số trừ đi chính nó thì bằng 0: 7 − 7 = 0.',
    }),
    ghep(2, 'Kéo dấu + hoặc − vào chỗ trống cho đúng.', [{ nhan: '6 _ 3 = 9', dung: '+' }, { nhan: '8 _ 2 = 6', dung: '−' }], [], {
      giai: '6 + 3 = 9 (thêm vào thì lớn hơn); 8 − 2 = 6 (bớt đi thì bé hơn).',
    }),
    dien(2, '1 + 2 + 3 = ___', [6], {
      giai: 'Tính lần lượt từ trái sang phải: 1 + 2 = 3, 3 + 3 = 6.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dien(3, 'Lấy 10 trừ 4 rồi cộng 3 được ___.', [9], {
      giai: '10 − 4 = 6, rồi 6 + 3 = 9.',
    }),
    chonNhieu(3, 'Những phép tính nào có kết quả bằng 8?', ['4 + 4', '10 − 2', '5 + 2', '9 − 1', '6 + 1'], [0, 1, 3], {
      giai: '4 + 4 = 8; 10 − 2 = 8; 9 − 1 = 8. Còn 5 + 2 = 7; 6 + 1 = 7.',
    }),
    dien(3, 'Hai số cộng lại bằng 7. Số lớn hơn số bé 1. Số lớn là ___.', [4], {
      giai: 'Thử: 4 + 3 = 7 và 4 hơn 3 đúng 1. Số lớn là 4.',
    }),
    chon(3, '9 − ☐ = 5. Số cần điền vào ô trống là:', ['3', '5', '4', '14'], 2, {
      giai: '9 bớt mấy còn 5? 5 thêm 4 là 9, nên 9 − 4 = 5.',
    }),
    dien(3, 'Mẹ có 10 quả cam. Mẹ cho bà 3 quả, cho bé 2 quả. Mẹ còn ___ quả cam.', [5], {
      hinh: { h: 90, ve: hangAnh('orange', 10, 10, 10, 20, 26, 4) },
      giai: '10 − 3 = 7, rồi 7 − 2 = 5. Mẹ còn 5 quả cam.',
    }),
    chonO(3, 'Chạm vào các ô có phép tính bằng 5.', ['2 + 3', '6 − 1', '4 + 2', '10 − 5', '3 + 1', '5 + 0', '9 − 3', '1 + 4', '8 − 2'], [0, 1, 3, 5, 7], {
      cot: 3,
      giai: '2 + 3, 6 − 1, 10 − 5, 5 + 0, 1 + 4 đều bằng 5. Còn 4 + 2 = 6, 3 + 1 = 4, 9 − 3 = 6, 8 − 2 = 6.',
    }),
    dien(3, '5 + 3 = ___ + 4', [4], {
      giai: '5 + 3 = 8. Số nào cộng 4 được 8? Đó là 4 (4 + 4 = 8).',
    }),
    dungSai(3, 'Số liền sau của 9 là 10.', true, {
      giai: 'Đúng. 9 thêm 1 là 10.',
    }),
    chon(3, 'Nam có 3 viên bi. Minh có nhiều hơn Nam 2 viên bi. Minh có mấy viên bi?', ['5', '1', '3', '2'], 0, {
      hinh: { h: 90, ve: hangAnh('marble', 3, 3, 30, 22, 40, 6) + chu(92, 84, 'Nam: 3', { s: 14, a: 'middle', c: C.mute }) + chu(250, 54, 'Minh: ?', { s: 16, a: 'middle', c: C.mute }) },
      giai: 'Nhiều hơn 2 viên thì cộng thêm 2: 3 + 2 = 5 viên bi.',
    }),
    dien(3, 'Hai số giống nhau cộng lại bằng 10. Mỗi số là ___.', [5], {
      giai: '5 + 5 = 10, nên mỗi số là 5.',
    }),
  ],
} satisfies Bai;
