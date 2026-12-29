import { bang, chon, chonCanh, chonO, dienHinh, dungSai, ghep, noi, noiNgang, xep, type Bai } from '../kieu';
import { C, chu, datCot, hangAnh } from '../ve';
import { chuoi, cong, kq, lechCot, pt, queBot, tru, vatSo } from './_cong-tru';
import { canhBong, canhTao, chuoiO, cotKhuyetO, datCotO, gopO, hangO, theSo, type CoO } from './_tren-hinh';

/** Câu điền ngay trên hình: `v` đã có sẵn ô nét đứt và khung ô. */
const dh = (chang: 1 | 2 | 3, de: string, h: number, v: CoO, giai: string) => dienHinh(chang, de, { h, ve: v.ve }, v.o, { giai });

/* Bài 33. Luyện tập chung (cộng, trừ không nhớ trong phạm vi 100). */

type P = [number, '+' | '-', number];
const chonPhep = (ds: P[], dk: (k: number) => boolean) => ({
  o: ds.map(([a, op, b]) => pt(a, op, b)),
  dung: ds.map(([a, op, b], i) => (dk(kq(a, op, b)) ? i : -1)).filter((i) => i >= 0),
});
const p10 = chonPhep([[20, '+', 20], [50, '-', 10], [30, '+', 10], [45, '-', 5], [60, '-', 30], [25, '+', 14]], (k) => k === 40);
const so17 = [39, 32, 49, 26, 34, 13];
const dung17 = [so17.indexOf(cong(24, 15)), so17.indexOf(tru(58, 26))];
const so25 = [25, 40, 33, 43, 17, 61];
const tao17 = canhTao(so17);
const bong25 = canhBong(so25);

export default {
  so: 33,
  ten: 'Bài 33: Luyện tập chung',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    dh(1, 'Đặt tính rồi tính: 34 + 52', 146, datCotO(122, 18, 34, '+', 52, cong(34, 52)),
      '4 + 2 = 6, 3 + 5 = 8. Được 86.'),
    dh(1, 'Đặt tính rồi tính: 79 − 46', 146, datCotO(122, 18, 79, '-', 46, tru(79, 46)),
      '9 − 6 = 3, 7 − 4 = 3. Được 33.'),
    chon(1, 'Phép tính nào có kết quả bằng 50?', [pt(70, '-', 30), pt(40, '+', 5), pt(20, '+', 30), pt(60, '-', 50)], 2, {
      giai: '20 + 30 = 50. Còn 70 − 30 = 40, 40 + 5 = 45, 60 − 50 = 10.',
    }),
    dh(1, 'Tính nhẩm rồi điền vào ô.', 116, gopO(hangO(8, ['40 + 50 =', { dap: cong(40, 50) }]), hangO(64, ['90 − 20 =', { dap: tru(90, 20) }])),
      '4 chục + 5 chục = 9 chục = 90. 9 chục − 2 chục = 7 chục = 70.'),
    noiNgang(1, 'Cún nào nhặt được quả bóng nào? Nối cún với bóng ghi kết quả đúng.', [
      [{ t: pt(23, '+', 6), anh: 'puppy' }, { t: String(cong(23, 6)), anh: 'ball' }],
      [{ t: pt(58, '-', 7), anh: 'puppy' }, { t: String(tru(58, 7)), anh: 'ball' }],
      [{ t: pt(41, '+', 44), anh: 'puppy' }, { t: String(cong(41, 44)), anh: 'ball' }],
      [{ t: pt(96, '-', 32), anh: 'puppy' }, { t: String(tru(96, 32)), anh: 'ball' }],
    ], { giai: '23 + 6 = 29, 58 − 7 = 51, 41 + 44 = 85, 96 − 32 = 64.' }),
    dungSai(1, 'Hình que tính minh hoạ phép tính 45 − 12 = 33.', tru(45, 12) === 33, {
      hinh: { ve: queBot(4, 5, 1, 2) },
      giai: 'Đúng. Có 45 que, gạch đi 1 bó và 2 que (12 que), còn 3 bó và 3 que: 33.',
    }),
    ghep(1, 'Kéo dấu + hoặc − vào chỗ trống.', [{ nhan: '35 _ 4 = 39', dung: '+' }, { nhan: '68 _ 8 = 60', dung: '−' }], [], {
      giai: '35 thêm 4 được 39 (dấu +). 68 bớt 8 còn 60 (dấu −).',
    }),
    dh(1, 'Trong bể có 15 con cá vàng, mẹ thả thêm 4 con nữa. Điền phép tính tìm số cá.', 172,
      gopO(`<rect x="14" y="10" width="150" height="100" rx="14" fill="#d8f0ff" stroke="#8fb8d8" stroke-width="2"/>` + vatSo('fish', 44, 16, 84, 15) + chu(186, 66, '+', { s: 32, w: 800, a: 'middle', c: C.blue }) + hangAnh('fish', 4, 2, 210, 24, 40, 6),
        hangO(120, ['15 +', { dap: 4 }, '=', { dap: cong(15, 4) }])),
      'Có 15 con, thả thêm 4 con: 15 + 4 = 19 con cá.'),
    chon(1, 'Chọn dấu đúng: 50 + 20 ___ 80 − 10', ['>', '<', '='], 2, {
      giai: '50 + 20 = 70 và 80 − 10 = 70. Hai bên bằng nhau nên điền dấu =.',
    }),
    chonO(1, 'Chạm vào các phép tính có kết quả bằng 40.', p10.o, p10.dung, {
      cot: 3,
      giai: '20 + 20, 50 − 10, 30 + 10, 45 − 5 đều bằng 40. Còn 60 − 30 = 30, 25 + 14 = 39.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dh(2, 'Điền số vào ô theo mũi tên.', 110, chuoiO([32, { dap: cong(32, 7) }, { dap: tru(cong(32, 7), 5) }], ['+ 7', '− 5'], 40),
      '32 + 7 = 39, rồi 39 − 5 = 34.'),
    bang(2, 'Tính rồi viết kết quả vào bảng.', ['Phép tính', 'Kết quả'], [[pt(56, '+', 3), null], [pt(87, '-', 25), null], [pt(44, '+', 44), null]], [cong(56, 3), tru(87, 25), cong(44, 44)], {
      giai: '56 + 3 = 59. 87 − 25 = 62. 44 + 44 = 88.',
    }),
    dh(2, 'Hộp có 48 cái bút chì, các bạn lấy đi 16 cái. Điền phép tính tìm số bút chì còn lại.', 170,
      gopO(vatSo('pencil', 50, 10, 96, 48) + chu(170, 66, '−', { s: 36, w: 800, a: 'middle', c: C.red }) + vatSo('pencil', 200, 20, 76, 16),
        hangO(118, [{ dap: 48 }, '− 16 =', { dap: tru(48, 16) }])),
      'Có 48 cái, lấy đi 16 cái: 48 − 16 = 32 cái bút chì.'),
    xep(2, 'Xếp các phép tính theo kết quả từ bé đến lớn.', [pt(99, '-', 88), pt(25, '+', 3), pt(12, '+', 30), pt(69, '-', 9)], {
      giai: '99 − 88 = 11, 25 + 3 = 28, 12 + 30 = 42, 69 − 9 = 60.',
    }),
    dh(2, 'Điền số còn thiếu vào ô.', 116, gopO(hangO(8, [{ dap: tru(75, 30) }, '+ 30 = 75']), hangO(64, [{ dap: cong(45, 30) }, '− 30 = 45'])),
      '45 + 30 = 75 nên ô thứ nhất là 45. 75 − 30 = 45 nên ô thứ hai là 75.'),
    dungSai(2, 'Bạn Tú đặt tính và tính 68 − 4 như hình. Bạn Tú làm đúng hay sai?', false, {
      hinh: { h: 140, ve: lechCot(122, 18, 68, '-', 4, 28) },
      giai: 'Sai. Số 4 phải viết thẳng cột với 8. 68 − 4 = 64.',
    }),
    chonCanh(2, 'Hái các quả táo ghi kết quả của 24 + 15 và của 58 − 26.', tao17.hinh, tao17.vat, dung17, {
      giai: '24 + 15 = 39 và 58 − 26 = 32.',
    }),
    noi(2, 'Nối hai phép tính có kết quả bằng nhau.', [[pt(30, '+', 25), pt(59, '-', 4)], [pt(47, '-', 12), pt(20, '+', 15)], [pt(66, '+', 22), pt(99, '-', 11)]], {
      giai: '30 + 25 = 59 − 4 = 55. 47 − 12 = 20 + 15 = 35. 66 + 22 = 99 − 11 = 88.',
    }),
    chon(2, 'An có 36 viên bi, An cho Bình 12 viên. An còn lại bao nhiêu viên bi?', ['14', '24', '34', '48'], 1, {
      hinh: { h: 110, ve: vatSo('marble', 60, 10, 84, 36) + chu(178, 60, '−', { s: 34, w: 800, a: 'middle', c: C.red }) + vatSo('marble', 206, 18, 70, 12) },
      giai: 'Cho đi thì bớt: 36 − 12 = 24 viên bi.',
    }),
    dh(2, 'Tính 40 + 25 − 15: điền số vào ô theo mũi tên.', 110, chuoiO([40, { dap: cong(40, 25) }, { dap: tru(cong(40, 25), 15) }], ['+ 25', '− 15'], 40),
      '40 + 25 = 65, rồi 65 − 15 = 50.'),

    /* ───── Chặng 3 · Thử thách ───── */
    dh(3, 'Điền chữ số còn thiếu vào ô.', 150, cotKhuyetO(106, 10, '3?', '+', '?2', String(cong(36, 42)), [6, 4]),
      'Hàng đơn vị: mấy cộng 2 bằng 8? Là 6. Hàng chục: 3 cộng mấy bằng 7? Là 4. Phép tính 36 + 42 = 78.'),
    dh(3, 'Dùng ba số 26, 31, 57. Điền kết quả vào ô.', 180,
      gopO(theSo([26, 31, 57]), hangO(72, ['26 + 31 =', { dap: cong(26, 31) }]), hangO(126, ['57 − 26 =', { dap: tru(57, 26) }])),
      '26 + 31 = 57. 57 − 26 = 31.'),
    chon(3, 'Số nào cộng với 24 rồi trừ đi 10 thì được 45?', ['31', '21', '79', '41'], tru(cong(31, 24), 10) === 45 ? 0 : -1, {
      hinh: { h: 110, ve: chuoi(['?', '?', 45], ['+ 24', '− 10'], 40) },
      giai: 'Đi ngược: 45 + 10 = 55, 55 − 24 = 31. Thử lại: 31 + 24 = 55, 55 − 10 = 45.',
    }),
    dh(3, 'Trên xe buýt có 35 người. Đến bến, 12 người xuống xe và 4 người lên xe. Bây giờ trên xe có bao nhiêu người? Điền vào ô.', 210,
      gopO(vatSo('bus', 90, 6, 140, 35), hangO(160, ['Trên xe có', { dap: cong(tru(35, 12), 4) }, 'người'], { s: 20 })),
      '35 − 12 = 23 (người xuống thì bớt), 23 + 4 = 27 (người lên thì thêm).'),
    chonCanh(3, 'Bé cầm chùm bóng. Chạm vào hai quả bóng có tổng bằng 68.', bong25.hinh, bong25.vat, [so25.indexOf(25), so25.indexOf(43)], {
      giai: '25 + 43 = 68. Các cặp khác không có tổng bằng 68.',
    }),
    chon(3, 'Số lớn nhất có hai chữ số trừ đi số lớn nhất có một chữ số thì bằng:', ['90', '89', '0', '100'], tru(99, 9) === 90 ? 0 : -1, {
      giai: 'Số lớn nhất có hai chữ số là 99, số lớn nhất có một chữ số là 9. 99 − 9 = 90.',
    }),
    dh(3, 'Điền số còn thiếu vào ô để hai bên bằng nhau.', 64, hangO(10, ['23 +', { dap: tru(tru(99, 11), 23) }, '= 99 − 11']),
      '99 − 11 = 88. 23 cộng mấy được 88? 23 + 65 = 88. Số cần điền là 65.'),
    dungSai(3, '70 − 30 = 30 + 10', tru(70, 30) === cong(30, 10), {
      giai: 'Đúng. 70 − 30 = 40 và 30 + 10 = 40.',
    }),
    ghep(3, 'Kéo số đúng vào mỗi chỗ trống.', [{ nhan: '_ + 21 = 65', dung: String(tru(65, 21)) }, { nhan: '88 − _ = 65', dung: String(tru(88, 65)) }], ['46', '33'], {
      giai: '44 + 21 = 65. 88 − 23 = 65.',
    }),
    dh(3, 'Lan nghĩ một số. Lấy số đó trừ đi 12 rồi cộng thêm 5 thì được 47. Đi ngược từ 47, điền số vào các ô.', 110,
      chuoiO([{ dap: cong(tru(47, 5), 12) }, { dap: tru(47, 5) }, 47], ['− 12', '+ 5'], 40),
      'Đi ngược: 47 − 5 = 42, 42 + 12 = 54. Số Lan nghĩ là 54. Thử lại: 54 − 12 = 42, 42 + 5 = 47.'),
  ],
} satisfies Bai;
