import { bang, chon, chonO, dien, dienHinh, dungSai, ghep, noi, noiNgang, phanLoai, type Bai } from '../kieu';
import { anh, C, chu, datCot, hangAnh, muiTen, tachSo } from '../ve';
import { cong, lechCot, pt, queCong, vatSo } from './_cong-tru';
import { chuoiMuiTenO, chuoiO, cotKhuyetO, datCotO, gopO, hangO, theSo, tiaNhayO, type CoO } from './_tren-hinh';

/** Câu điền ngay trên hình: `v` đã có sẵn ô nét đứt và khung ô. */
const dh = (chang: 1 | 2 | 3, de: string, h: number, v: CoO, giai: string) => dienHinh(chang, de, { h, ve: v.ve }, v.o, { giai });
const tia10 = tiaNhayO(30, 40, 30, cong(30, 6), 'frog');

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
    dh(1, 'Có 32 que tính, thêm 4 que tính. Có tất cả bao nhiêu que tính? Điền vào ô.', 176,
      gopO(queCong(3, 2, 0, 4, 20), hangO(118, ['32 + 4 =', { dap: cong(32, 4) }])),
      '3 chục que giữ nguyên, 2 que thêm 4 que là 6 que: 32 + 4 = 36.'),
    dh(1, 'Đặt tính rồi tính: 42 + 5', 146, datCotO(122, 18, 42, '+', 5, cong(42, 5)),
      'Viết 5 thẳng cột với 2. Cộng hàng đơn vị: 2 + 5 = 7. Hạ 4. Được 47.'),
    chon(1, 'Kết quả của phép tính 61 + 7 là:', ['13', '67', '68', '78'], 2, {
      giai: 'Hàng đơn vị: 1 + 7 = 8, hàng chục giữ 6. 61 + 7 = 68.',
    }),
    dungSai(1, 'Bạn Nam đặt tính và tính 34 + 3 như hình. Bạn Nam làm đúng hay sai?', false, {
      hinh: { h: 140, ve: lechCot(122, 18, 34, '+', 3, 64) },
      giai: 'Sai. Số 3 phải viết thẳng cột với 4 (hàng đơn vị). 34 + 3 = 37.',
    }),
    noiNgang(1, 'Mèo nào câu được con cá nào? Nối mèo với cá ghi kết quả đúng.', [
      [{ t: pt(20, '+', 5), anh: 'cat' }, { t: String(cong(20, 5)), anh: 'fish' }],
      [{ t: pt(53, '+', 4), anh: 'cat' }, { t: String(cong(53, 4)), anh: 'fish' }],
      [{ t: pt(71, '+', 6), anh: 'cat' }, { t: String(cong(71, 6)), anh: 'fish' }],
      [{ t: pt(46, '+', 3), anh: 'cat' }, { t: String(cong(46, 3)), anh: 'fish' }],
    ], { giai: '20 + 5 = 25, 53 + 4 = 57, 71 + 6 = 77, 46 + 3 = 49.' }),
    dh(1, 'Tính nhẩm rồi điền vào ô.', 160,
      gopO(queCong(5, 0, 0, 3, 10, 80), hangO(108, ['50 + 3 =', { dap: cong(50, 3) }], { cx: 80, s: 21 }), hangO(108, ['80 + 9 =', { dap: cong(80, 9) }], { cx: 238, s: 21 })),
      '5 chục và 3 đơn vị là 53. 8 chục và 9 đơn vị là 89.'),
    chonO(1, 'Chạm vào các phép tính có kết quả bằng 38.', p7.o, p7.dung, {
      cot: 3,
      giai: '35 + 3, 32 + 6, 30 + 8, 31 + 7 đều bằng 38. Còn 34 + 5 = 39, 33 + 4 = 37.',
    }),
    dh(1, 'Lan có 24 quả cam, mẹ cho Lan thêm 5 quả. Lan có tất cả bao nhiêu quả cam? Điền vào ô.', 180,
      gopO(vatSo('basket', 30, 14, 100, 24) + chu(160, 74, '+', { s: 34, w: 800, a: 'middle', c: C.blue }) + hangAnh('orange', 5, 3, 196, 22, 34, 6),
        hangO(130, ['Có tất cả', { dap: cong(24, 5) }, 'quả cam'], { s: 20 })),
      'Có 24 quả, thêm 5 quả: 24 + 5 = 29 quả cam.'),
    chon(1, 'Số cần điền: 52 + ___ = 56', ['3', '4', '6', '14'], 1, {
      giai: '2 thêm mấy được 6? 2 thêm 4 được 6. Vậy 52 + 4 = 56.',
    }),
    dienHinh(1, 'Ếch đứng ở số 30 rồi nhảy thêm 6 bước. Ếch đến số nào? Điền vào ô dưới vạch.', tia10.hinh, tia10.o, {
      giai: 'Từ 30 đếm thêm 6: 31, 32, 33, 34, 35, 36. Ếch đến số 36.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dh(2, 'Đặt tính rồi tính: 5 + 62', 146, datCotO(122, 18, 5, '+', 62, cong(5, 62)),
      'Viết 5 thẳng cột với 2 (hàng đơn vị). 5 + 2 = 7, hạ 6. Được 67.'),
    dh(2, 'Điền số vào ô trống theo mũi tên.', 110, chuoiO([45, { dap: cong(45, 3) }, { dap: cong(cong(45, 3), 1) }], ['+ 3', '+ 1'], 40),
      '45 + 3 = 48, rồi 48 + 1 = 49.'),
    ghep(2, 'Kéo dấu đúng vào chỗ trống.', [{ nhan: '41 _ 6 = 47', dung: '+' }], ['−'], {
      giai: '41 thêm 6 được 47 nên dùng dấu +: 41 + 6 = 47.',
    }),
    chon(2, 'Chọn dấu đúng: 33 + 5 ___ 39', ['>', '<', '='], 1, {
      giai: '33 + 5 = 38. Mà 38 bé hơn 39, nên điền dấu <.',
    }),
    bang(2, 'Điền số vào ô trống.', ['Số', 'Thêm', 'Được'], [['62', '3', null], ['24', null, '29'], [null, '5', '85']], [cong(62, 3), 5, 80], {
      giai: '62 + 3 = 65. 24 thêm 5 được 29. 80 thêm 5 được 85.',
    }),
    phanLoai(2, 'Thả mỗi phép tính vào đúng rổ.', p16.o.map((t, i) => ({ t, ro: p16.dung.includes(i) ? 'Lớn hơn 50' : 'Bé hơn 50' })),
      [{ t: 'Lớn hơn 50', anh: 'basket' }, { t: 'Bé hơn 50', anh: 'basket' }],
      { giai: '51 + 3 = 54, 53 + 6 = 59, 50 + 4 = 54 lớn hơn 50. Còn 42 + 5 = 47, 47 + 2 = 49, 46 + 1 = 47 bé hơn 50.' }),
    dh(2, 'Trong chuồng có 43 con gà, có thêm 6 con gà chạy vào. Điền phép tính tìm số gà.', 184,
      gopO(`<rect x="20" y="16" width="130" height="100" rx="12" fill="#fff3d6" stroke="#c9a66b" stroke-width="2"/>${anh('hen', 40, 24, 70)}` + chu(85, 108, '43 con', { s: 15, a: 'middle' }) +
          muiTen(250, 66, 162, 66) + hangAnh('chick', 6, 3, 180, 22, 34, 4),
        hangO(132, ['43 +', { dap: 6 }, '=', { dap: cong(43, 6) }])),
      'Có 43 con, thêm 6 con chạy vào: 43 + 6 = 49 con gà.'),
    dungSai(2, 'Phép tính trong hình đúng hay sai?', true, {
      hinh: { h: 140, ve: datCot(122, 18, 73, '+', 5, String(cong(73, 5))) },
      giai: 'Đúng. 3 + 5 = 8, hạ 7: 73 + 5 = 78.',
    }),
    dienHinh(2, 'Số nào cộng với 4 thì được 59? Điền vào ô trống trên sơ đồ.', { h: 140, ve: tachSo(160, 6, 59, '?', 4) },
      [{ x: 74, y: 80, w: 52, h: 52, dap: cong(55, 4) === 59 ? 55 : -1 }],
      { giai: '59 gồm 55 và 4 (vì 55 + 4 = 59). Số cần điền là 55.' }),
    noi(2, 'Nối hai phép tính có kết quả bằng nhau.', [[pt(31, '+', 5), pt(33, '+', 3)], [pt(52, '+', 7), pt(54, '+', 5)], [pt(80, '+', 6), pt(83, '+', 3)]], {
      giai: '31 + 5 = 33 + 3 = 36. 52 + 7 = 54 + 5 = 59. 80 + 6 = 83 + 3 = 86.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dh(3, 'Điền chữ số còn thiếu vào ô.', 150, cotKhuyetO(106, 10, '3?', '+', ' 4', '38', [cong(34, 4) === 38 ? 4 : -1]),
      'Hàng đơn vị: mấy cộng 4 bằng 8? 4 + 4 = 8. Chữ số còn thiếu là 4 (34 + 4 = 38).'),
    dh(3, 'Dùng ba số 52, 6, 58 viết phép cộng đúng.', 130, gopO(theSo([52, 6, 58]), hangO(76, ['52 +', { dap: 6 }, '=', { dap: cong(52, 6) }])),
      '52 + 6 = 58.'),
    chon(3, 'Số nào cộng với 3 được 67?', ['61', '63', '64', '70'], 2, {
      giai: '64 + 3 = 67 (hàng đơn vị 4 + 3 = 7).',
    }),
    dh(3, 'Trong giỏ có 21 quả táo. Bé hái thêm 4 quả rồi hái thêm 3 quả nữa. Trong giỏ có tất cả bao nhiêu quả táo? Điền vào ô.', 180,
      gopO(vatSo('basket', 16, 14, 100, 21) + chu(132, 74, '+', { s: 30, w: 800, a: 'middle', c: C.blue }) + hangAnh('apple', 4, 2, 150, 30, 30, 4) + chu(232, 74, '+', { s: 30, w: 800, a: 'middle', c: C.blue }) + hangAnh('apple', 3, 2, 250, 30, 30, 4),
        hangO(130, ['Có tất cả', { dap: cong(cong(21, 4), 3) }, 'quả táo'], { s: 20 })),
      '21 + 4 = 25, rồi 25 + 3 = 28 quả táo.'),
    chonO(3, 'Chạm vào tất cả các phép tính có kết quả bằng 49.', p25.o, p25.dung, {
      cot: 3,
      giai: '45 + 4, 42 + 7, 40 + 9, 41 + 8 đều bằng 49. Còn 46 + 2 = 48, 43 + 5 = 48.',
    }),
    chon(3, 'An có 34 viên bi. Bình có nhiều hơn An 5 viên bi. Bình có bao nhiêu viên bi?', ['29', '35', '39', '84'], 2, {
      hinh: { h: 110, ve: vatSo('marble', 50, 10, 80, 34) + chu(90, 104, 'An', { s: 15, a: 'middle' }) + anh('marble', 190, 10, 80) + chu(230, 104, 'Bình: nhiều hơn 5', { s: 14, a: 'middle' }) },
      giai: 'Nhiều hơn 5 viên thì lấy 34 + 5 = 39 viên bi.',
    }),
    dh(3, 'Điền số còn thiếu vào ô trên mũi tên.', 124, chuoiMuiTenO([60, 67, 69], ['+', '+'], [7, 2], 66),
      '60 thêm 7 được 67. 67 thêm 2 được 69.'),
    dungSai(3, 'Kết quả của 24 + 5 lớn hơn 30.', cong(24, 5) > 30, {
      giai: 'Sai. 24 + 5 = 29, mà 29 bé hơn 30.',
    }),
    ghep(3, 'Kéo số đúng vào mỗi chỗ trống.', [{ nhan: '_ + 3 = 48', dung: '45' }, { nhan: '48 + _ = 49', dung: '1' }], ['51', '3'], {
      giai: '45 + 3 = 48. 48 + 1 = 49.',
    }),
    dh(3, 'Một số cộng với 5 thì được 77. Điền số đó vào ô.', 110, chuoiO([{ dap: cong(72, 5) === 77 ? 72 : -1 }, 77], ['+ 5'], 40, 220, 50),
      'Số nào thêm 5 được 77? 72 + 5 = 77. Số đó là 72.'),
  ],
} satisfies Bai;
