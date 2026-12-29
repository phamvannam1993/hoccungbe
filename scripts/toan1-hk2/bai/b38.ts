import { bang, chon, chonNhieu, chonO, dien, dienHinh, dungSai, ghep, noi, xep, type Bai } from '../kieu';
import { anh, C, chu, hangAnh, khung10, tachSo } from '../ve';
import { chuoi, dongO, gop, voiDap, type VeO } from './_cong-tru';

/* Bài 38. Ôn tập các số và phép tính trong phạm vi 10 — Chặng 1: đếm, cộng trừ có hình · Chặng 2: tìm số, bài toán · Chặng 3: vận dụng, nâng cao. */

/** Gạch chéo lên ảnh ở góc (x, y), cỡ `co`. */
const gach = (x: number, y: number, co: number) => `<line x1="${x + 4}" y1="${y + 4}" x2="${x + co - 4}" y2="${y + co - 4}" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`;

/** Phép tính cỡ lớn giữa hình, `null` là ô điền. */
const phep = (...phan: (string | null)[]) => dongO(160, 30, phan, { s: 34, ow: 62, oh: 54 });
/** Câu điền trên hình: v = hình có ô, h = chiều cao. */
const tren = (chang: 1 | 2 | 3, de: string, h: number, v: VeO, dap: (string | number)[], giai: string) => dienHinh(chang, de, { h, ve: v.ve }, voiDap(v, ...dap), { giai });

export default {
  so: 38,
  ten: 'Bài 38: Ôn tập các số và phép tính trong phạm vi 10',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    tren(1, 'Có bao nhiêu con vịt?', 120, gop(hangAnh('duck', 7, 4, 10, 6, 44, 8), dongO(262, 38, [null, 'con'])), [7],
      'Đếm: hàng trên 4 con, hàng dưới 3 con. 4 và 3 là 7 con vịt.'),
    chon(1, '3 + 4 = ?', ['6', '7', '8', '1'], 1, {
      hinh: { h: 100, ve: hangAnh('orange', 3, 3, 24, 30, 32, 4) + chu(152, 58, '+', { s: 34, w: 800, a: 'middle' }) + hangAnh('orange', 4, 4, 172, 30, 32, 4) },
      giai: '3 quả cam thêm 4 quả cam là 7 quả cam: 3 + 4 = 7.',
    }),
    tren(1, 'Có 9 quả bóng, bay mất 5 quả. Điền kết quả phép tính.', 166,
      gop(Array.from({ length: 9 }, (_, i) => anh('balloon', 10 + i * 34, 10, 32, 64) + (i >= 4 ? gach(10 + i * 34, 22, 32) : '')).join('') + chu(160, 96, 'Bay mất 5 quả bóng', { s: 13, a: 'middle', c: C.mute }),
        dongO(160, 110, ['9 − 5 =', null], { s: 30, ow: 58, oh: 48 })), [4],
      'Có 9 quả bóng, bay mất 5 quả, còn lại 4 quả: 9 − 5 = 4.'),
    noi(1, 'Nối phép tính với kết quả.', [['2 + 3', '5'], ['6 + 2', '8'], ['10 − 4', '6'], ['9 − 0', '9']], {
      giai: '2 + 3 = 5; 6 + 2 = 8; 10 − 4 = 6; 9 − 0 = 9 (trừ đi 0 thì giữ nguyên).',
    }),
    chon(1, 'Số lớn nhất trong các số 6, 9, 3, 7 là:', ['6', '3', '7', '9'], 3, {
      giai: 'Đếm từ 1 đến 10, số 9 đứng sau cùng trong các số đã cho nên lớn nhất.',
    }),
    dienHinh(1, '8 gồm 5 và mấy? Điền vào vòng tròn trống.', { h: 140, ve: tachSo(160, 6, 8, 5, '?') }, [{ x: 194, y: 80, w: 52, h: 52, dap: 3 }], {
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
    tren(1, 'Cần thêm mấy chấm nữa để đầy khung 10?', 130, gop(khung10(95, 14, 6, 26), dongO(160, 76, ['Cần thêm', null, 'chấm'])), [4],
      'Khung có 6 chấm. 6 thêm 4 là 10, nên cần thêm 4 chấm.'),

    /* ───── Chặng 2 · Luyện tập ───── */
    tren(2, 'Số nào điền vào ô trống?', 114, phep('5 +', null, '= 9'), [4],
      '5 thêm 4 là 9, nên số cần điền là 4.'),
    tren(2, 'Điền số vào ô trống.', 114, phep(null, '− 3 = 7'), [10],
      'Số nào bớt 3 còn 7? 7 thêm 3 là 10, nên số cần điền là 10.'),
    chon(2, 'Điền dấu: 3 + 5 ... 9', ['>', '<', '='], 1, {
      giai: '3 + 5 = 8, mà 8 < 9.',
    }),
    tren(2, 'Có 6 con chim đậu trên cành, 2 con bay đi. Còn lại mấy con chim?', 160,
      gop(Array.from({ length: 6 }, (_, i) => anh('bird', 8 + i * 51, 16, 48) + (i >= 4 ? gach(8 + i * 51, 16, 48) : '')).join(''), dongO(160, 92, ['Còn lại', null, 'con chim'])), [4],
      '6 con bớt 2 con còn 4 con: 6 − 2 = 4.'),
    tren(2, 'Có 4 con gà mẹ và 5 con gà con. Có tất cả bao nhiêu con gà?', 124,
      gop(hangAnh('hen', 4, 4, 10, 14, 48, 8) + hangAnh('chick', 5, 5, 14, 78, 30, 6) + chu(280, 112, 'con gà', { s: 14, a: 'middle', c: C.mute }),
        dongO(280, 40, [null], { ow: 60, oh: 50 })), [9],
      '4 con gà mẹ và 5 con gà con: 4 + 5 = 9 con gà.'),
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
    tren(2, 'Tính rồi điền kết quả vào ô.', 114, phep('1 + 2 + 3 =', null), [6],
      'Tính lần lượt từ trái sang phải: 1 + 2 = 3, 3 + 3 = 6.'),

    /* ───── Chặng 3 · Thử thách ───── */
    tren(3, 'Lấy 10 trừ 4 rồi cộng 3. Điền số vào các ô.', 116,
      { ve: chuoi([10, '?', '?'], ['− 4', '+ 3'], 50), o: [{ x: 132, y: 50, w: 56, h: 46 }, { x: 254, y: 50, w: 56, h: 46 }] }, [6, 9],
      '10 − 4 = 6, rồi 6 + 3 = 9.'),
    chonNhieu(3, 'Những phép tính nào có kết quả bằng 8?', ['4 + 4', '10 − 2', '5 + 2', '9 − 1', '6 + 1'], [0, 1, 3], {
      giai: '4 + 4 = 8; 10 − 2 = 8; 9 − 1 = 8. Còn 5 + 2 = 7; 6 + 1 = 7.',
    }),
    dien(3, 'Hai số cộng lại bằng 7. Số lớn hơn số bé 1. Số lớn là ___.', [4], {
      giai: 'Thử: 4 + 3 = 7 và 4 hơn 3 đúng 1. Số lớn là 4.',
    }),
    chon(3, '9 − ☐ = 5. Số cần điền vào ô trống là:', ['3', '5', '4', '14'], 2, {
      giai: '9 bớt mấy còn 5? 5 thêm 4 là 9, nên 9 − 4 = 5.',
    }),
    tren(3, 'Mẹ có 10 quả cam. Mẹ cho bà 3 quả, cho bé 2 quả. Mẹ còn mấy quả cam?', 120,
      gop(hangAnh('orange', 10, 10, 10, 14, 26, 4), dongO(160, 60, ['Mẹ còn', null, 'quả cam'])), [5],
      '10 − 3 = 7, rồi 7 − 2 = 5. Mẹ còn 5 quả cam.'),
    chonO(3, 'Chạm vào các ô có phép tính bằng 5.', ['2 + 3', '6 − 1', '4 + 2', '10 − 5', '3 + 1', '5 + 0', '9 − 3', '1 + 4', '8 − 2'], [0, 1, 3, 5, 7], {
      cot: 3,
      giai: '2 + 3, 6 − 1, 10 − 5, 5 + 0, 1 + 4 đều bằng 5. Còn 4 + 2 = 6, 3 + 1 = 4, 9 − 3 = 6, 8 − 2 = 6.',
    }),
    tren(3, 'Điền số vào ô để hai bên bằng nhau.', 114, phep('5 + 3 =', null, '+ 4'), [4],
      '5 + 3 = 8. Số nào cộng 4 được 8? Đó là 4 (4 + 4 = 8).'),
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
