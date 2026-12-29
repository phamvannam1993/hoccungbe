import { bang, chon, chonO, dienHinh, dungSai, ghep, noi, noiNgang, type Bai } from '../kieu';
import { anh, C, chu, datCot, hangAnh, muiTen } from '../ve';
import { lechCot, pt, queBot, tru, vatSo } from './_cong-tru';
import { chuoiMuiTenO, chuoiO, cotKhuyetO, datCotO, gopO, hangO, theSo, tiaNhayO, type CoO } from './_tren-hinh';

/** Câu điền ngay trên hình: `v` đã có sẵn ô nét đứt và khung ô. */
const dh = (chang: 1 | 2 | 3, de: string, h: number, v: CoO, giai: string) => dienHinh(chang, de, { h, ve: v.ve }, v.o, { giai });
const tia10 = tiaNhayO(40, 50, 48, tru(48, 5), 'rabbit');

/* Bài 31. Phép trừ số có hai chữ số cho số có một chữ số (không nhớ). */

const chonPhep = (ds: [number, number][], dk: (k: number) => boolean) => ({
  o: ds.map(([a, b]) => pt(a, '-', b)),
  dung: ds.map(([a, b], i) => (dk(tru(a, b)) ? i : -1)).filter((i) => i >= 0),
});
const p7 = chonPhep([[35, 5], [48, 6], [67, 7], [52, 2], [74, 3], [89, 9]], (k) => k % 10 === 0);
const p16 = chonPhep([[38, 5], [36, 3], [39, 6], [37, 5], [35, 3], [34, 1]], (k) => k === 33);
const p25ds: [number, number][] = [[47, 4], [49, 8], [46, 1], [48, 6]];
const p25kq = p25ds.map(([a, b]) => tru(a, b));
const p25 = { o: p25ds.map(([a, b]) => pt(a, '-', b)), dung: [p25kq.indexOf(Math.max(...p25kq))] };

export default {
  so: 31,
  ten: 'Bài 31: Phép trừ số có hai chữ số cho số có một chữ số',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    dh(1, 'Có 47 que tính, bớt đi 3 que tính. Còn lại bao nhiêu que tính? Điền vào ô.', 176,
      gopO(queBot(4, 7, 0, 3, 20), hangO(118, ['47 − 3 =', { dap: tru(47, 3) }])),
      '4 chục que giữ nguyên. 7 que bớt 3 que còn 4 que. 47 − 3 = 44.'),
    dh(1, 'Đặt tính rồi tính: 58 − 6', 146, datCotO(122, 18, 58, '-', 6, tru(58, 6)),
      'Viết 6 thẳng cột với 8. Trừ hàng đơn vị: 8 − 6 = 2. Hạ 5. Được 52.'),
    chon(1, 'Kết quả của phép tính 68 − 5 là:', ['13', '18', '63', '73'], 2, {
      giai: 'Hàng đơn vị: 8 − 5 = 3, hàng chục giữ 6. 68 − 5 = 63.',
    }),
    dungSai(1, 'Bạn Minh đặt tính và tính 76 − 4 như hình. Bạn Minh làm đúng hay sai?', false, {
      hinh: { h: 140, ve: lechCot(122, 18, 76, '-', 4, 36) },
      giai: 'Sai. Số 4 phải viết thẳng cột với 6 (hàng đơn vị). 76 − 4 = 72.',
    }),
    noiNgang(1, 'Ong nào bay đến bông hoa nào? Nối ong với hoa ghi kết quả đúng.', [
      [{ t: pt(29, '-', 4), anh: 'bee' }, { t: String(tru(29, 4)), anh: 'flower' }],
      [{ t: pt(37, '-', 5), anh: 'bee' }, { t: String(tru(37, 5)), anh: 'flower' }],
      [{ t: pt(88, '-', 6), anh: 'bee' }, { t: String(tru(88, 6)), anh: 'flower' }],
      [{ t: pt(54, '-', 3), anh: 'bee' }, { t: String(tru(54, 3)), anh: 'flower' }],
    ], { giai: '29 − 4 = 25, 37 − 5 = 32, 88 − 6 = 82, 54 − 3 = 51.' }),
    dh(1, 'Tính nhẩm rồi điền vào ô.', 160,
      gopO(queBot(4, 5, 0, 5, 10, 80), hangO(108, ['45 − 5 =', { dap: tru(45, 5) }], { cx: 80, s: 21 }), hangO(108, ['79 − 9 =', { dap: tru(79, 9) }], { cx: 238, s: 21 })),
      'Bớt hết que lẻ thì còn số tròn chục: 45 − 5 = 40, 79 − 9 = 70.'),
    chonO(1, 'Chạm vào các phép tính có kết quả là số tròn chục.', p7.o, p7.dung, {
      cot: 3,
      giai: '35 − 5 = 30, 67 − 7 = 60, 52 − 2 = 50, 89 − 9 = 80. Còn 48 − 6 = 42, 74 − 3 = 71.',
    }),
    dh(1, 'Trên cây có 26 con chim, 4 con bay đi. Trên cây còn lại bao nhiêu con chim? Điền vào ô.', 182,
      gopO(anh('tree', 38, 2, 102) + chu(89, 124, 'có 26 con chim', { s: 13, a: 'middle', c: C.mute }) + muiTen(170, 60, 205, 40) + hangAnh('bird', 4, 2, 220, 12, 40, 6) + chu(266, 120, 'bay đi 4 con', { s: 13, a: 'middle', c: C.mute }),
        hangO(134, ['Còn lại', { dap: tru(26, 4) }, 'con chim'], { s: 20 })),
      'Có 26 con, bay đi 4 con: 26 − 4 = 22 con chim.'),
    chon(1, 'Số cần điền: 57 − ___ = 51', ['1', '5', '6', '7'], 2, {
      giai: '7 bớt mấy còn 1? 7 bớt 6 còn 1. Vậy 57 − 6 = 51.',
    }),
    dienHinh(1, 'Thỏ đứng ở số 48 rồi nhảy lùi 5 bước. Thỏ đến số nào? Điền vào ô dưới vạch.', tia10.hinh, tia10.o, {
      giai: 'Từ 48 đếm lùi 5: 47, 46, 45, 44, 43. Thỏ đến số 43.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dh(2, 'Đặt tính rồi tính: 99 − 7', 146, datCotO(122, 18, 99, '-', 7, tru(99, 7)),
      '9 − 7 = 2, hạ 9. Được 92.'),
    dh(2, 'Điền số vào ô theo mũi tên.', 110, chuoiO([69, { dap: tru(69, 5) }, { dap: tru(tru(69, 5), 4) }], ['− 5', '− 4'], 40),
      '69 − 5 = 64, rồi 64 − 4 = 60.'),
    ghep(2, 'Kéo dấu + hoặc − vào chỗ trống.', [{ nhan: '86 _ 5 = 81', dung: '−' }, { nhan: '72 _ 4 = 76', dung: '+' }], [], {
      giai: '86 bớt 5 còn 81 nên dùng dấu −. 72 thêm 4 được 76 nên dùng dấu +.',
    }),
    chon(2, 'Chọn dấu đúng: 47 − 3 ___ 45', ['>', '<', '='], 1, {
      giai: '47 − 3 = 44. Mà 44 bé hơn 45, nên điền dấu <.',
    }),
    bang(2, 'Điền số vào ô trống.', ['Số', 'Bớt', 'Còn'], [['66', '4', null], ['39', null, '32'], [null, '5', '73']], [tru(66, 4), 7, 78], {
      giai: '66 − 4 = 62. 39 bớt 7 còn 32. 78 bớt 5 còn 73.',
    }),
    chonO(2, 'Chạm vào các phép tính có kết quả bằng 33.', p16.o, p16.dung, {
      cot: 3,
      giai: '38 − 5, 36 − 3, 39 − 6, 34 − 1 đều bằng 33. Còn 37 − 5 = 32, 35 − 3 = 32.',
    }),
    dh(2, 'Cửa hàng có 58 quả bóng, đã bán đi 6 quả. Điền phép tính tìm số bóng còn lại.', 170,
      gopO(vatSo('ball', 50, 10, 96, 58) + chu(170, 66, '−', { s: 36, w: 800, a: 'middle', c: C.red }) + hangAnh('ball', 6, 3, 200, 20, 30, 6),
        hangO(118, [{ dap: 58 }, '− 6 =', { dap: tru(58, 6) }])),
      'Có 58 quả, bán đi 6 quả: 58 − 6 = 52 quả bóng.'),
    dungSai(2, 'Phép tính trong hình đúng hay sai?', true, {
      hinh: { h: 140, ve: datCot(122, 18, 65, '-', 3, String(tru(65, 3))) },
      giai: 'Đúng. 5 − 3 = 2, hạ 6: 65 − 3 = 62.',
    }),
    dh(2, 'Số nào trừ đi 3 thì còn 41? Điền vào ô.', 110, chuoiO([{ dap: tru(44, 3) === 41 ? 44 : -1 }, 41], ['− 3'], 40, 220, 50),
      'Số nào bớt 3 còn 41? 44 − 3 = 41. Số cần điền là 44.'),
    noi(2, 'Nối hai phép tính có kết quả bằng nhau.', [[pt(29, '-', 7), pt(25, '-', 3)], [pt(48, '-', 5), pt(46, '-', 3)], [pt(67, '-', 4), pt(65, '-', 2)]], {
      giai: '29 − 7 = 25 − 3 = 22. 48 − 5 = 46 − 3 = 43. 67 − 4 = 65 − 2 = 63.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dh(3, 'Điền chữ số còn thiếu vào ô.', 150, cotKhuyetO(106, 10, '5?', '-', ' 3', '54', [tru(57, 3) === 54 ? 7 : -1]),
      'Hàng đơn vị: mấy trừ 3 còn 4? 7 − 3 = 4. Chữ số còn thiếu là 7 (57 − 3 = 54).'),
    dh(3, 'Từ ba số 49, 7, 42 viết được hai phép trừ. Điền kết quả vào ô.', 180,
      gopO(theSo([49, 7, 42]), hangO(72, ['49 − 7 =', { dap: tru(49, 7) }]), hangO(126, ['49 − 42 =', { dap: tru(49, 42) }])),
      '42 + 7 = 49, nên 49 − 7 = 42 và 49 − 42 = 7.'),
    chon(3, 'Số nào trừ đi 4 thì được 35?', ['31', '34', '39', '40'], 2, {
      giai: '39 − 4 = 35 (hàng đơn vị 9 − 4 = 5).',
    }),
    dh(3, 'Trong rổ có 38 quả trứng. Mẹ lấy ra 5 quả, rồi lấy thêm 2 quả nữa. Trong rổ còn bao nhiêu quả trứng? Điền vào ô.', 170,
      gopO(vatSo('basket', 30, 10, 100, 38) + chu(156, 66, '−', { s: 34, w: 800, a: 'middle', c: C.red }) + hangAnh('egg', 5, 5, 176, 24, 22, 3) + hangAnh('egg', 2, 2, 176, 70, 22, 3),
        hangO(120, ['Trong rổ còn', { dap: tru(tru(38, 5), 2) }, 'quả trứng'], { s: 20 })),
      '38 − 5 = 33, rồi 33 − 2 = 31 quả trứng.'),
    chonO(3, 'Chạm vào phép tính có kết quả lớn nhất.', p25.o, p25.dung, {
      cot: 4,
      giai: '47 − 4 = 43, 49 − 8 = 41, 46 − 1 = 45, 48 − 6 = 42. Lớn nhất là 45 (46 − 1).',
    }),
    chon(3, 'Bình có 29 cái kẹo. An có ít hơn Bình 6 cái kẹo. An có bao nhiêu cái kẹo?', ['23', '26', '33', '35'], 0, {
      hinh: { h: 110, ve: vatSo('candy', 50, 10, 80, 29) + chu(90, 104, 'Bình', { s: 15, a: 'middle' }) + anh('candy', 190, 10, 80) + chu(230, 104, 'An: ít hơn 6', { s: 14, a: 'middle' }) },
      giai: 'Ít hơn 6 cái thì lấy 29 − 6 = 23 cái kẹo.',
    }),
    dh(3, 'Điền số còn thiếu vào ô trên mũi tên.', 124, chuoiMuiTenO([78, 72, 70], ['−', '−'], [6, 2], 66),
      '78 bớt 6 còn 72. 72 bớt 2 còn 70.'),
    dungSai(3, 'Kết quả của 56 − 4 bé hơn 50.', tru(56, 4) < 50, {
      giai: 'Sai. 56 − 4 = 52, mà 52 lớn hơn 50.',
    }),
    ghep(3, 'Kéo số đúng vào mỗi chỗ trống.', [{ nhan: '_ − 5 = 64', dung: '69' }, { nhan: '64 − _ = 61', dung: '3' }], ['59', '4'], {
      giai: '69 − 5 = 64. 64 − 3 = 61.',
    }),
    dh(3, 'Một số trừ đi 6 thì được 83. Điền số đó vào ô.', 110, chuoiO([{ dap: tru(89, 6) === 83 ? 89 : -1 }, 83], ['− 6'], 40, 220, 50),
      '89 − 6 = 83. Số đó là 89.'),
  ],
} satisfies Bai;
