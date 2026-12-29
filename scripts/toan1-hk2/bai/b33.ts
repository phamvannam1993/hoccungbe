import { bang, chon, chonO, dien, dungSai, ghep, noi, xep, type Bai } from '../kieu';
import { C, chu, datCot, hangAnh } from '../ve';
import { chuoi, cong, cotKhuyet, kq, lechCot, pt, queBot, tru, vatSo } from './_cong-tru';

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

export default {
  so: 33,
  ten: 'Bài 33: Luyện tập chung',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    dien(1, 'Đặt tính rồi tính: 34 + 52 = ___', [cong(34, 52)], {
      hinh: { h: 140, ve: datCot(122, 18, 34, '+', 52) },
      giai: '4 + 2 = 6, 3 + 5 = 8. Được 86.',
    }),
    dien(1, 'Đặt tính rồi tính: 79 − 46 = ___', [tru(79, 46)], {
      hinh: { h: 140, ve: datCot(122, 18, 79, '-', 46) },
      giai: '9 − 6 = 3, 7 − 4 = 3. Được 33.',
    }),
    chon(1, 'Phép tính nào có kết quả bằng 50?', [pt(70, '-', 30), pt(40, '+', 5), pt(20, '+', 30), pt(60, '-', 50)], 2, {
      giai: '20 + 30 = 50. Còn 70 − 30 = 40, 40 + 5 = 45, 60 − 50 = 10.',
    }),
    dien(1, 'Tính nhẩm: 40 + 50 = ___ và 90 − 20 = ___', [cong(40, 50), tru(90, 20)], {
      giai: '4 chục + 5 chục = 9 chục = 90. 9 chục − 2 chục = 7 chục = 70.',
    }),
    noi(1, 'Nối phép tính với kết quả đúng.', [[pt(23, '+', 6), String(cong(23, 6))], [pt(58, '-', 7), String(tru(58, 7))], [pt(41, '+', 44), String(cong(41, 44))], [pt(96, '-', 32), String(tru(96, 32))]], {
      giai: '23 + 6 = 29, 58 − 7 = 51, 41 + 44 = 85, 96 − 32 = 64.',
    }),
    dungSai(1, 'Hình que tính minh hoạ phép tính 45 − 12 = 33.', tru(45, 12) === 33, {
      hinh: { ve: queBot(4, 5, 1, 2) },
      giai: 'Đúng. Có 45 que, gạch đi 1 bó và 2 que (12 que), còn 3 bó và 3 que: 33.',
    }),
    ghep(1, 'Kéo dấu + hoặc − vào chỗ trống.', [{ nhan: '35 _ 4 = 39', dung: '+' }, { nhan: '68 _ 8 = 60', dung: '−' }], [], {
      giai: '35 thêm 4 được 39 (dấu +). 68 bớt 8 còn 60 (dấu −).',
    }),
    dien(1, 'Trong bể có 15 con cá vàng, mẹ thả thêm 4 con nữa. Viết phép tính tìm số cá: 15 + ___ = ___', [4, cong(15, 4)], {
      hinh: { h: 120, ve: `<rect x="14" y="10" width="150" height="100" rx="14" fill="#d8f0ff" stroke="#8fb8d8" stroke-width="2"/>` + vatSo('fish', 44, 16, 84, 15) + chu(186, 66, '+', { s: 32, w: 800, a: 'middle', c: C.blue }) + hangAnh('fish', 4, 2, 210, 24, 40, 6) },
      giai: 'Có 15 con, thả thêm 4 con: 15 + 4 = 19 con cá.',
    }),
    chon(1, 'Chọn dấu đúng: 50 + 20 ___ 80 − 10', ['>', '<', '='], 2, {
      giai: '50 + 20 = 70 và 80 − 10 = 70. Hai bên bằng nhau nên điền dấu =.',
    }),
    chonO(1, 'Chạm vào các phép tính có kết quả bằng 40.', p10.o, p10.dung, {
      cot: 3,
      giai: '20 + 20, 50 − 10, 30 + 10, 45 − 5 đều bằng 40. Còn 60 − 30 = 30, 25 + 14 = 39.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dien(2, 'Điền số theo mũi tên: 32 → ___ → ___', [cong(32, 7), tru(cong(32, 7), 5)], {
      hinh: { h: 110, ve: chuoi([32, '?', '?'], ['+ 7', '− 5'], 40) },
      giai: '32 + 7 = 39, rồi 39 − 5 = 34.',
    }),
    bang(2, 'Tính rồi viết kết quả vào bảng.', ['Phép tính', 'Kết quả'], [[pt(56, '+', 3), null], [pt(87, '-', 25), null], [pt(44, '+', 44), null]], [cong(56, 3), tru(87, 25), cong(44, 44)], {
      giai: '56 + 3 = 59. 87 − 25 = 62. 44 + 44 = 88.',
    }),
    dien(2, 'Hộp có 48 cái bút chì, các bạn lấy đi 16 cái. Viết phép tính tìm số bút chì còn lại: ___ − ___ = ___', [48, 16, tru(48, 16)], {
      hinh: { h: 120, ve: vatSo('pencil', 50, 10, 96, 48) + chu(170, 66, '−', { s: 36, w: 800, a: 'middle', c: C.red }) + vatSo('pencil', 200, 20, 76, 16) },
      giai: 'Có 48 cái, lấy đi 16 cái: 48 − 16 = 32 cái bút chì.',
    }),
    xep(2, 'Xếp các phép tính theo kết quả từ bé đến lớn.', [pt(99, '-', 88), pt(25, '+', 3), pt(12, '+', 30), pt(69, '-', 9)], {
      giai: '99 − 88 = 11, 25 + 3 = 28, 12 + 30 = 42, 69 − 9 = 60.',
    }),
    dien(2, '___ + 30 = 75 và ___ − 30 = 45', [tru(75, 30), cong(45, 30)], {
      giai: '45 + 30 = 75 nên ô thứ nhất là 45. 75 − 30 = 45 nên ô thứ hai là 75.',
    }),
    dungSai(2, 'Bạn Tú đặt tính và tính 68 − 4 như hình. Bạn Tú làm đúng hay sai?', false, {
      hinh: { h: 140, ve: lechCot(122, 18, 68, '-', 4, 28) },
      giai: 'Sai. Số 4 phải viết thẳng cột với 8. 68 − 4 = 64.',
    }),
    chonO(2, 'Chạm vào các quả táo ghi kết quả của 24 + 15 và của 58 − 26.', so17.map((t) => ({ anh: 'apple', t })), dung17, {
      cot: 3, kieu: 'vat',
      giai: '24 + 15 = 39 và 58 − 26 = 32.',
    }),
    noi(2, 'Nối hai phép tính có kết quả bằng nhau.', [[pt(30, '+', 25), pt(59, '-', 4)], [pt(47, '-', 12), pt(20, '+', 15)], [pt(66, '+', 22), pt(99, '-', 11)]], {
      giai: '30 + 25 = 59 − 4 = 55. 47 − 12 = 20 + 15 = 35. 66 + 22 = 99 − 11 = 88.',
    }),
    chon(2, 'An có 36 viên bi, An cho Bình 12 viên. An còn lại bao nhiêu viên bi?', ['14', '24', '34', '48'], 1, {
      hinh: { h: 110, ve: vatSo('marble', 60, 10, 84, 36) + chu(178, 60, '−', { s: 34, w: 800, a: 'middle', c: C.red }) + vatSo('marble', 206, 18, 70, 12) },
      giai: 'Cho đi thì bớt: 36 − 12 = 24 viên bi.',
    }),
    dien(2, 'Tính: 40 + 25 − 15 = ___', [tru(cong(40, 25), 15)], {
      hinh: { h: 110, ve: chuoi([40, '?', '?'], ['+ 25', '− 15'], 40) },
      giai: '40 + 25 = 65, rồi 65 − 15 = 50.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dien(3, 'Điền chữ số còn thiếu: ô ở số trên là ___, ô ở số dưới là ___.', [6, 4], {
      hinh: { h: 140, ve: cotKhuyet(122, 18, '3?', '+', '?2', String(cong(36, 42))) },
      giai: 'Hàng đơn vị: mấy cộng 2 bằng 8? Là 6. Hàng chục: 3 cộng mấy bằng 7? Là 4. Phép tính 36 + 42 = 78.',
    }),
    dien(3, 'Dùng ba số 26, 31, 57: 26 + 31 = ___ và 57 − 26 = ___', [cong(26, 31), tru(57, 26)], {
      hinh: { h: 90, ve: [26, 31, 57].map((n, i) => `<rect x="${70 + i * 66}" y="20" width="54" height="50" rx="10" fill="${C.sun}" stroke="${C.ink}" stroke-width="2"/>` + chu(97 + i * 66, 54, n, { s: 24, w: 800, a: 'middle' })).join('') },
      giai: '26 + 31 = 57. 57 − 26 = 31.',
    }),
    chon(3, 'Số nào cộng với 24 rồi trừ đi 10 thì được 45?', ['31', '21', '79', '41'], tru(cong(31, 24), 10) === 45 ? 0 : -1, {
      hinh: { h: 110, ve: chuoi(['?', '?', 45], ['+ 24', '− 10'], 40) },
      giai: 'Đi ngược: 45 + 10 = 55, 55 − 24 = 31. Thử lại: 31 + 24 = 55, 55 − 10 = 45.',
    }),
    dien(3, 'Trên xe buýt có 35 người. Đến bến, 12 người xuống xe và 4 người lên xe. Trên xe có ___ người.', [cong(tru(35, 12), 4)], {
      hinh: { h: 120, ve: vatSo('bus', 90, 6, 140, 35) },
      giai: '35 − 12 = 23 (người xuống thì bớt), 23 + 4 = 27 (người lên thì thêm).',
    }),
    chonO(3, 'Chạm vào hai quả bóng có tổng bằng 68.', so25.map((t) => ({ anh: 'balloon', t })), [0, 3], {
      cot: 3, kieu: 'vat',
      giai: '25 + 43 = 68. Các cặp khác không có tổng bằng 68.',
    }),
    chon(3, 'Số lớn nhất có hai chữ số trừ đi số lớn nhất có một chữ số thì bằng:', ['90', '89', '0', '100'], tru(99, 9) === 90 ? 0 : -1, {
      giai: 'Số lớn nhất có hai chữ số là 99, số lớn nhất có một chữ số là 9. 99 − 9 = 90.',
    }),
    dien(3, '23 + ___ = 99 − 11', [tru(tru(99, 11), 23)], {
      giai: '99 − 11 = 88. 23 cộng mấy được 88? 23 + 65 = 88. Số cần điền là 65.',
    }),
    dungSai(3, '70 − 30 = 30 + 10', tru(70, 30) === cong(30, 10), {
      giai: 'Đúng. 70 − 30 = 40 và 30 + 10 = 40.',
    }),
    ghep(3, 'Kéo số đúng vào mỗi chỗ trống.', [{ nhan: '_ + 21 = 65', dung: String(tru(65, 21)) }, { nhan: '88 − _ = 65', dung: String(tru(88, 65)) }], ['46', '33'], {
      giai: '44 + 21 = 65. 88 − 23 = 65.',
    }),
    dien(3, 'Lan nghĩ một số. Lấy số đó trừ đi 12 rồi cộng thêm 5 thì được 47. Số Lan nghĩ là ___.', [cong(tru(47, 5), 12)], {
      hinh: { h: 110, ve: chuoi(['?', '?', 47], ['− 12', '+ 5'], 40) },
      giai: 'Đi ngược: 47 − 5 = 42, 42 + 12 = 54. Thử lại: 54 − 12 = 42, 42 + 5 = 47.',
    }),
  ],
} satisfies Bai;
