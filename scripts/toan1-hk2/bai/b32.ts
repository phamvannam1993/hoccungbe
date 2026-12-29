import { bang, chon, chonCanh, chonO, dienHinh, dungSai, ghep, noi, noiNgang, xep, type Bai } from '../kieu';
import { C, chu, datCot, tachSo } from '../ve';
import { pt, queBot, tru, vatSo } from './_cong-tru';
import { canhBong, chuoiO, cotKhuyetO, datCotO, gopO, hangO, theSo, type CoO } from './_tren-hinh';

/** Câu điền ngay trên hình: `v` đã có sẵn ô nét đứt và khung ô. */
const dh = (chang: 1 | 2 | 3, de: string, h: number, v: CoO, giai: string) => dienHinh(chang, de, { h, ve: v.ve }, v.o, { giai });

/* Bài 32. Phép trừ số có hai chữ số cho số có hai chữ số (không nhớ). */

const chonPhep = (ds: [number, number][], dk: (k: number) => boolean) => ({
  o: ds.map(([a, b]) => pt(a, '-', b)),
  dung: ds.map(([a, b], i) => (dk(tru(a, b)) ? i : -1)).filter((i) => i >= 0),
});
const p7 = chonPhep([[45, 24], [36, 15], [58, 37], [49, 27], [67, 46], [38, 16]], (k) => k === 21);
const p14 = chonPhep([[39, 30], [29, 20], [19, 10], [68, 50], [49, 40], [57, 47]], (k) => k === 9);
const so25 = [55, 31, 75, 46, 18, 64];
const bong25 = canhBong(so25);

export default {
  so: 32,
  ten: 'Bài 32: Phép trừ số có hai chữ số cho số có hai chữ số',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    dh(1, 'Có 56 que tính, bớt đi 23 que tính. Còn lại bao nhiêu que tính? Điền vào ô.', 176,
      gopO(queBot(5, 6, 2, 3, 20), hangO(118, ['56 − 23 =', { dap: tru(56, 23) }])),
      '5 chục bớt 2 chục còn 3 chục. 6 que bớt 3 que còn 3 que. 56 − 23 = 33.'),
    dh(1, 'Đặt tính rồi tính: 87 − 25', 146, datCotO(122, 18, 87, '-', 25, tru(87, 25)),
      'Trừ hàng đơn vị: 7 − 5 = 2. Trừ hàng chục: 8 − 2 = 6. Được 62.'),
    chon(1, 'Kết quả của phép tính 70 − 30 là:', ['4', '37', '40', '100'], 2, {
      hinh: { ve: queBot(7, 0, 3, 0) },
      giai: '7 chục bớt 3 chục còn 4 chục: 70 − 30 = 40.',
    }),
    dh(1, 'Tính nhẩm rồi điền vào ô.', 116, gopO(hangO(8, ['90 − 40 =', { dap: tru(90, 40) }]), hangO(64, ['60 − 60 =', { dap: tru(60, 60) }])),
      '9 chục − 4 chục = 5 chục = 50. Một số trừ đi chính nó bằng 0: 60 − 60 = 0.'),
    noiNgang(1, 'Khỉ nào hái được nải chuối nào? Tính rồi nối khỉ với chuối ghi kết quả.', [
      [{ t: pt(48, '-', 15), anh: 'monkey' }, { t: String(tru(48, 15)), anh: 'banana' }],
      [{ t: pt(79, '-', 36), anh: 'monkey' }, { t: String(tru(79, 36)), anh: 'banana' }],
      [{ t: pt(65, '-', 25), anh: 'monkey' }, { t: String(tru(65, 25)), anh: 'banana' }],
      [{ t: pt(97, '-', 51), anh: 'monkey' }, { t: String(tru(97, 51)), anh: 'banana' }],
    ], { giai: '48 − 15 = 33, 79 − 36 = 43, 65 − 25 = 40, 97 − 51 = 46.' }),
    dungSai(1, 'Phép tính trong hình đúng hay sai?', true, {
      hinh: { h: 140, ve: datCot(122, 18, 58, '-', 24, String(tru(58, 24))) },
      giai: 'Đúng. 8 − 4 = 4, 5 − 2 = 3: 58 − 24 = 34.',
    }),
    chonO(1, 'Chạm vào các phép tính có kết quả bằng 21.', p7.o, p7.dung, {
      cot: 3,
      giai: '45 − 24, 36 − 15, 58 − 37, 67 − 46 đều bằng 21. Còn 49 − 27 = 22, 38 − 16 = 22.',
    }),
    dh(1, 'Đàn vịt có 47 con, 25 con xuống ao bơi. Trên bờ còn lại bao nhiêu con vịt? Điền vào ô.', 172,
      gopO(vatSo('duck', 30, 10, 100, 47) + chu(160, 66, '−', { s: 36, w: 800, a: 'middle', c: C.red }) + vatSo('duck', 200, 14, 84, 25) + chu(242, 114, 'xuống ao', { s: 13, a: 'middle', c: C.mute }),
        hangO(124, ['Trên bờ còn', { dap: tru(47, 25) }, 'con vịt'], { s: 20 })),
      'Có 47 con, 25 con xuống ao: 47 − 25 = 22 con vịt.'),
    chon(1, 'Chọn dấu đúng: 68 − 23 ___ 46', ['>', '<', '='], 1, {
      giai: '68 − 23 = 45. Mà 45 bé hơn 46, nên điền dấu <.',
    }),
    ghep(1, 'Kéo số đúng vào chỗ trống.', [{ nhan: '80 − _ = 50', dung: '30' }], ['3', '20'], {
      giai: '8 chục bớt 3 chục còn 5 chục: 80 − 30 = 50.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dh(2, 'Đặt tính rồi tính: 96 − 54', 146, datCotO(122, 18, 96, '-', 54, tru(96, 54)),
      '6 − 4 = 2, 9 − 5 = 4. Được 42.'),
    dh(2, 'Điền số vào ô theo mũi tên.', 110, chuoiO([85, { dap: tru(85, 20) }, { dap: tru(tru(85, 20), 13) }], ['− 20', '− 13'], 40),
      '85 − 20 = 65, rồi 65 − 13 = 52.'),
    bang(2, 'Điền số vào ô trống.', ['Số', 'Bớt', 'Còn'], [['77', '35', null], ['59', null, '24'], [null, '32', '46']], [tru(77, 35), 35, 78], {
      giai: '77 − 35 = 42. 59 bớt 35 còn 24. 78 bớt 32 còn 46.',
    }),
    chonO(2, 'Chạm vào các phép tính có kết quả là số lớn nhất có một chữ số.', p14.o, p14.dung, {
      cot: 3,
      giai: 'Số lớn nhất có một chữ số là 9. 39 − 30, 29 − 20, 19 − 10, 49 − 40 đều bằng 9. Còn 68 − 50 = 18, 57 − 47 = 10.',
    }),
    dh(2, 'Cửa hàng có 68 quyển vở, đã bán 35 quyển. Điền phép tính tìm số vở còn lại.', 170,
      gopO(vatSo('notebook', 50, 10, 96, 68) + chu(170, 66, '−', { s: 36, w: 800, a: 'middle', c: C.red }) + vatSo('notebook', 196, 18, 76, 35),
        hangO(118, [{ dap: 68 }, '− 35 =', { dap: tru(68, 35) }])),
      'Có 68 quyển, bán đi 35 quyển: 68 − 35 = 33 quyển vở.'),
    xep(2, 'Xếp các phép tính theo kết quả từ bé đến lớn.', [pt(66, '-', 55), pt(50, '-', 20), pt(87, '-', 45), pt(98, '-', 24)], {
      giai: '66 − 55 = 11, 50 − 20 = 30, 87 − 45 = 42, 98 − 24 = 74.',
    }),
    dienHinh(2, 'Số nào trừ đi 32 thì còn 15? Điền vào ô trống trên sơ đồ.', { h: 140, ve: tachSo(160, 6, '?', 32, 15) },
      [{ x: 132, y: 2, w: 56, h: 52, dap: tru(47, 32) === 15 ? 47 : -1 }],
      { giai: 'Số cần tìm gồm 32 và 15: 32 + 15 = 47. Thử lại: 47 − 32 = 15.' }),
    dungSai(2, 'Bạn Hà đặt tính rồi tính như hình. Bạn Hà làm đúng hay sai?', false, {
      hinh: { h: 140, ve: datCot(122, 18, 79, '-', 43, '46') },
      giai: 'Sai. 9 − 3 = 6, 7 − 4 = 3: 79 − 43 = 36, không phải 46.',
    }),
    noi(2, 'Nối hai phép tính có kết quả bằng nhau.', [[pt(50, '-', 20), pt(40, '-', 10)], [pt(86, '-', 44), pt(63, '-', 21)], [pt(99, '-', 33), pt(77, '-', 11)]], {
      giai: '50 − 20 = 40 − 10 = 30. 86 − 44 = 63 − 21 = 42. 99 − 33 = 77 − 11 = 66.',
    }),
    chon(2, 'Lấy 76 trừ đi một số thì được 34. Số đó là:', ['32', '42', '44', '110'], 1, {
      giai: '76 − 42 = 34. Số đó là 42.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dh(3, 'Điền chữ số còn thiếu vào ô.', 150, cotKhuyetO(106, 10, '?8', '-', '2?', String(tru(68, 25)), [6, 5]),
      'Hàng đơn vị: 8 trừ mấy còn 3? Là 5. Hàng chục: mấy trừ 2 còn 4? Là 6. Phép tính 68 − 25 = 43.'),
    dh(3, 'Dùng ba số 89, 35, 54 viết hai phép trừ. Điền kết quả vào ô.', 180,
      gopO(theSo([89, 35, 54]), hangO(72, ['89 − 35 =', { dap: tru(89, 35) }]), hangO(126, ['89 − 54 =', { dap: tru(89, 54) }])),
      '89 − 35 = 54 và 89 − 54 = 35.'),
    chon(3, 'Số nào trừ đi 20 thì được 47?', ['27', '57', '67', '68'], 2, {
      giai: '67 − 20 = 47 (6 chục bớt 2 chục còn 4 chục, hàng đơn vị giữ 7).',
    }),
    dh(3, 'Thư viện có 78 quyển truyện. Buổi sáng các bạn mượn 23 quyển, buổi chiều mượn thêm 15 quyển. Thư viện còn bao nhiêu quyển truyện? Điền vào ô.', 170,
      gopO(vatSo('book', 20, 10, 96, 78) + chu(132, 66, '−', { s: 32, w: 800, a: 'middle', c: C.red }) + vatSo('book', 150, 22, 64, 23) + chu(228, 66, '−', { s: 32, w: 800, a: 'middle', c: C.red }) + vatSo('book', 244, 22, 64, 15),
        hangO(120, ['Thư viện còn', { dap: tru(tru(78, 23), 15) }, 'quyển'], { s: 20 })),
      '78 − 23 = 55, rồi 55 − 15 = 40 quyển truyện.'),
    chonCanh(3, 'Bé cầm chùm bóng. Chạm vào hai quả bóng mà lấy số lớn trừ số bé thì được 20.', bong25.hinh, bong25.vat, [so25.indexOf(55), so25.indexOf(75)], {
      giai: '75 − 55 = 20. Các cặp khác không có hiệu bằng 20.',
    }),
    chon(3, 'Số lớn nhất điền được vào ô để 58 − ? > 30 là:', ['20', '27', '28', '30'], 1, {
      giai: '58 − 27 = 31 lớn hơn 30. 58 − 28 = 30 không lớn hơn 30. Vậy số lớn nhất là 27.',
    }),
    dh(3, 'Tính 90 − 30 − 20: điền số vào ô theo mũi tên.', 110, chuoiO([90, { dap: tru(90, 30) }, { dap: tru(tru(90, 30), 20) }], ['− 30', '− 20'], 40),
      '90 − 30 = 60, rồi 60 − 20 = 40.'),
    dungSai(3, 'Lấy 64 trừ đi 21 thì được 43.', tru(64, 21) === 43, {
      giai: 'Đúng. 4 − 1 = 3, 6 − 2 = 4: 64 − 21 = 43.',
    }),
    ghep(3, 'Kéo chữ số đúng vào mỗi chỗ trống.', [{ nhan: '9_ − 31 = 64', dung: '5' }, { nhan: '_7 − 24 = 53', dung: '7' }], ['6', '3'], {
      giai: '95 − 31 = 64. 77 − 24 = 53.',
    }),
    dh(3, 'Lấy một số trừ đi 41 thì được 26. Điền số đó vào ô.', 110, chuoiO([{ dap: tru(67, 41) === 26 ? 67 : -1 }, 26], ['− 41'], 40, 220, 50),
      '41 + 26 = 67. Thử lại: 67 − 41 = 26. Số đó là 67.'),
  ],
} satisfies Bai;

