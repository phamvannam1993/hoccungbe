import { bang, chon, chonO, dien, dungSai, ghep, noi, tiaSo, type Bai } from '../kieu';
import { anh, C, chu, datCot, hangAnh, muiTen, tachSo } from '../ve';
import { chuoi, cong, cotKhuyet, lechCot, pt, queCong, vatSo } from './_cong-tru';

/* Bài 29. Phép cộng số có hai chữ số với số có một chữ số (không nhớ).
 * Chặng 1: que tính, đặt tính, tính nhẩm · Chặng 2: chuỗi tính, so sánh, lời văn · Chặng 3: vận dụng, nâng cao. */

const chonPhep = (ds: [number, number][], dk: (k: number) => boolean) => ({
  o: ds.map(([a, b]) => pt(a, '+', b)),
  dung: ds.map(([a, b], i) => (dk(cong(a, b)) ? i : -1)).filter((i) => i >= 0),
});
const p7 = chonPhep([[35, 3], [32, 6], [34, 5], [30, 8], [31, 7], [33, 4]], (k) => k === 38);
const p16 = chonPhep([[42, 5], [51, 3], [47, 2], [53, 6], [46, 1], [50, 4]], (k) => k > 50);
const p25 = chonPhep([[45, 4], [46, 2], [42, 7], [40, 9], [43, 5], [41, 8]], (k) => k === 49);

export default {
  so: 29,
  ten: 'Bài 29: Phép cộng số có hai chữ số với số có một chữ số',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    dien(1, 'Có 32 que tính, thêm 4 que tính. Có tất cả ___ que tính.', [cong(32, 4)], {
      hinh: { ve: queCong(3, 2, 0, 4) },
      giai: '3 chục que giữ nguyên, 2 que thêm 4 que là 6 que: 32 + 4 = 36.',
    }),
    dien(1, 'Đặt tính rồi tính: 42 + 5 = ___', [cong(42, 5)], {
      hinh: { h: 140, ve: datCot(122, 18, 42, '+', 5) },
      giai: 'Viết 5 thẳng cột với 2. Cộng hàng đơn vị: 2 + 5 = 7. Hạ 4. Được 47.',
    }),
    chon(1, 'Kết quả của phép tính 61 + 7 là:', ['13', '67', '68', '78'], 2, {
      giai: 'Hàng đơn vị: 1 + 7 = 8, hàng chục giữ 6. 61 + 7 = 68.',
    }),
    dungSai(1, 'Bạn Nam đặt tính và tính 34 + 3 như hình. Bạn Nam làm đúng hay sai?', false, {
      hinh: { h: 140, ve: lechCot(122, 18, 34, '+', 3, 64) },
      giai: 'Sai. Số 3 phải viết thẳng cột với 4 (hàng đơn vị). 34 + 3 = 37.',
    }),
    noi(1, 'Nối phép tính với kết quả đúng.', [[pt(20, '+', 5), String(cong(20, 5))], [pt(53, '+', 4), String(cong(53, 4))], [pt(71, '+', 6), String(cong(71, 6))], [pt(46, '+', 3), String(cong(46, 3))]], {
      giai: '20 + 5 = 25, 53 + 4 = 57, 71 + 6 = 77, 46 + 3 = 49.',
    }),
    dien(1, 'Tính nhẩm: 50 + 3 = ___ và 80 + 9 = ___', [cong(50, 3), cong(80, 9)], {
      hinh: { h: 110, ve: queCong(5, 0, 0, 3, 15, 80) },
      giai: '5 chục và 3 đơn vị là 53. 8 chục và 9 đơn vị là 89.',
    }),
    chonO(1, 'Chạm vào các phép tính có kết quả bằng 38.', p7.o, p7.dung, {
      cot: 3,
      giai: '35 + 3, 32 + 6, 30 + 8, 31 + 7 đều bằng 38. Còn 34 + 5 = 39, 33 + 4 = 37.',
    }),
    dien(1, 'Lan có 24 quả cam, mẹ cho Lan thêm 5 quả. Lan có tất cả ___ quả cam.', [cong(24, 5)], {
      hinh: { h: 130, ve: vatSo('basket', 30, 14, 100, 24) + chu(160, 74, '+', { s: 34, w: 800, a: 'middle', c: C.blue }) + hangAnh('orange', 5, 3, 196, 22, 34, 6) },
      giai: 'Có 24 quả, thêm 5 quả: 24 + 5 = 29 quả cam.',
    }),
    chon(1, 'Số cần điền: 52 + ___ = 56', ['3', '4', '6', '14'], 1, {
      giai: '2 thêm mấy được 6? 2 thêm 4 được 6. Vậy 52 + 4 = 56.',
    }),
    tiaSo(1, 'Ếch đứng ở số 30 rồi nhảy thêm 6 bước. Bấm vào số ếch đến (30 + 6).', 30, 40, 1, [cong(30, 6)], {
      giai: 'Từ 30 đếm thêm 6: 31, 32, 33, 34, 35, 36. Ếch đến số 36.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dien(2, 'Đặt tính rồi tính: 5 + 62 = ___', [cong(5, 62)], {
      hinh: { h: 140, ve: datCot(122, 18, 5, '+', 62) },
      giai: 'Viết 5 thẳng cột với 2 (hàng đơn vị). 5 + 2 = 7, hạ 6. Được 67.',
    }),
    dien(2, 'Điền số vào ô trống theo mũi tên: 45 → ___ → ___', [cong(45, 3), cong(cong(45, 3), 1)], {
      hinh: { h: 110, ve: chuoi([45, '?', '?'], ['+ 3', '+ 1'], 40) },
      giai: '45 + 3 = 48, rồi 48 + 1 = 49.',
    }),
    ghep(2, 'Kéo dấu đúng vào chỗ trống.', [{ nhan: '41 _ 6 = 47', dung: '+' }], ['−'], {
      giai: '41 thêm 6 được 47 nên dùng dấu +: 41 + 6 = 47.',
    }),
    chon(2, 'Chọn dấu đúng: 33 + 5 ___ 39', ['>', '<', '='], 1, {
      giai: '33 + 5 = 38. Mà 38 bé hơn 39, nên điền dấu <.',
    }),
    bang(2, 'Điền số vào ô trống.', ['Số', 'Thêm', 'Được'], [['62', '3', null], ['24', null, '29'], [null, '5', '85']], [cong(62, 3), 5, 80], {
      giai: '62 + 3 = 65. 24 thêm 5 được 29. 80 thêm 5 được 85.',
    }),
    chonO(2, 'Chạm vào các phép tính có kết quả lớn hơn 50.', p16.o, p16.dung, {
      cot: 3,
      giai: '51 + 3 = 54, 53 + 6 = 59, 50 + 4 = 54 lớn hơn 50. Các phép còn lại bằng 47, 49, 47.',
    }),
    dien(2, 'Trong chuồng có 43 con gà, có thêm 6 con gà chạy vào. Viết phép tính tìm số gà: 43 + ___ = ___', [6, cong(43, 6)], {
      hinh: {
        h: 130,
        ve: `<rect x="20" y="16" width="130" height="100" rx="12" fill="#fff3d6" stroke="#c9a66b" stroke-width="2"/>${anh('hen', 40, 24, 70)}` + chu(85, 108, '43 con', { s: 15, a: 'middle' }) +
          muiTen(250, 66, 162, 66) + hangAnh('chick', 6, 3, 180, 22, 34, 4),
      },
      giai: 'Có 43 con, thêm 6 con chạy vào: 43 + 6 = 49 con gà.',
    }),
    dungSai(2, 'Phép tính trong hình đúng hay sai?', true, {
      hinh: { h: 140, ve: datCot(122, 18, 73, '+', 5, String(cong(73, 5))) },
      giai: 'Đúng. 3 + 5 = 8, hạ 7: 73 + 5 = 78.',
    }),
    dien(2, '___ + 4 = 59', [55], {
      hinh: { h: 140, ve: tachSo(160, 6, 59, '?', 4) },
      giai: '59 gồm 55 và 4 (vì 55 + 4 = 59). Số cần điền là 55.',
    }),
    noi(2, 'Nối hai phép tính có kết quả bằng nhau.', [[pt(31, '+', 5), pt(33, '+', 3)], [pt(52, '+', 7), pt(54, '+', 5)], [pt(80, '+', 6), pt(83, '+', 3)]], {
      giai: '31 + 5 = 33 + 3 = 36. 52 + 7 = 54 + 5 = 59. 80 + 6 = 83 + 3 = 86.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dien(3, 'Chữ số còn thiếu trong ô là ___.', [cong(34, 4) === 38 ? 4 : -1], {
      hinh: { h: 140, ve: cotKhuyet(122, 18, '3?', '+', ' 4', '38') },
      giai: 'Hàng đơn vị: mấy cộng 4 bằng 8? 4 + 4 = 8. Chữ số còn thiếu là 4 (34 + 4 = 38).',
    }),
    dien(3, 'Dùng ba số 52, 6, 58 viết phép cộng đúng: 52 + ___ = ___', [6, cong(52, 6)], {
      hinh: { h: 90, ve: [52, 6, 58].map((n, i) => `<rect x="${70 + i * 66}" y="20" width="54" height="50" rx="10" fill="${C.sun}" stroke="${C.ink}" stroke-width="2"/>` + chu(97 + i * 66, 54, n, { s: 24, w: 800, a: 'middle' })).join('') },
      giai: '52 + 6 = 58.',
    }),
    chon(3, 'Số nào cộng với 3 được 67?', ['61', '63', '64', '70'], 2, {
      giai: '64 + 3 = 67 (hàng đơn vị 4 + 3 = 7).',
    }),
    dien(3, 'Trong giỏ có 21 quả táo. Bé hái thêm 4 quả rồi hái thêm 3 quả nữa. Trong giỏ có tất cả ___ quả táo.', [cong(cong(21, 4), 3)], {
      hinh: { h: 130, ve: vatSo('basket', 16, 14, 100, 21) + chu(132, 74, '+', { s: 30, w: 800, a: 'middle', c: C.blue }) + hangAnh('apple', 4, 2, 150, 30, 30, 4) + chu(232, 74, '+', { s: 30, w: 800, a: 'middle', c: C.blue }) + hangAnh('apple', 3, 2, 250, 30, 30, 4) },
      giai: '21 + 4 = 25, rồi 25 + 3 = 28 quả táo.',
    }),
    chonO(3, 'Chạm vào tất cả các phép tính có kết quả bằng 49.', p25.o, p25.dung, {
      cot: 3,
      giai: '45 + 4, 42 + 7, 40 + 9, 41 + 8 đều bằng 49. Còn 46 + 2 = 48, 43 + 5 = 48.',
    }),
    chon(3, 'An có 34 viên bi. Bình có nhiều hơn An 5 viên bi. Bình có bao nhiêu viên bi?', ['29', '35', '39', '84'], 2, {
      hinh: { h: 110, ve: vatSo('marble', 50, 10, 80, 34) + chu(90, 104, 'An', { s: 15, a: 'middle' }) + anh('marble', 190, 10, 80) + chu(230, 104, 'Bình: nhiều hơn 5', { s: 14, a: 'middle' }) },
      giai: 'Nhiều hơn 5 viên thì lấy 34 + 5 = 39 viên bi.',
    }),
    dien(3, '60 + ___ = 67 và 67 + ___ = 69', [7, 2], {
      hinh: { h: 110, ve: chuoi([60, 67, 69], ['+ ?', '+ ?'], 40) },
      giai: '60 thêm 7 được 67. 67 thêm 2 được 69.',
    }),
    dungSai(3, 'Kết quả của 24 + 5 lớn hơn 30.', cong(24, 5) > 30, {
      giai: 'Sai. 24 + 5 = 29, mà 29 bé hơn 30.',
    }),
    ghep(3, 'Kéo số đúng vào mỗi chỗ trống.', [{ nhan: '_ + 3 = 48', dung: '45' }, { nhan: '48 + _ = 49', dung: '1' }], ['51', '3'], {
      giai: '45 + 3 = 48. 48 + 1 = 49.',
    }),
    dien(3, 'Một số cộng với 5 thì được 77. Số đó là ___.', [72], {
      hinh: { h: 110, ve: `<g transform="translate(50 0)">${chuoi(['?', 77], ['+ 5'], 40, 220)}</g>` },
      giai: 'Số nào thêm 5 được 77? 72 + 5 = 77. Số đó là 72.',
    }),
  ],
} satisfies Bai;
