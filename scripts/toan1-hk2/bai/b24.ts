import { bang, chon, chonNhieu, chonO, dien, dungSai, noi, tiaSo, xep, type Bai } from '../kieu';
import { anh, bangSo, C, chu, hangAnh, queTinh, tiaVe } from '../ve';

/* Bài 24. Luyện tập chung (ôn Bài 21–23) — Chặng 1: đọc, viết, cấu tạo số · Chặng 2: so sánh, bảng số · Chặng 3: vận dụng, nâng cao. */

export default {
  so: 24,
  ten: 'Bài 24: Luyện tập chung',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Có bao nhiêu que tính?', ['10', '37', '70', '73'], 3, {
      hinh: { ve: queTinh(7, 3, 30, 100) },
      giai: '7 bó là 7 chục, thêm 3 que rời: 73.',
    }),
    dien(1, '82 gồm ___ chục và ___ đơn vị.', [8, 2], {
      hinh: { ve: queTinh(8, 2, 30, 100) },
      giai: '82 có chữ số 8 ở hàng chục, chữ số 2 ở hàng đơn vị: 8 chục và 2 đơn vị.',
    }),
    chon(1, 'Số "bốn mươi mốt" viết là:', ['14', '40', '41', '401'], 2, {
      giai: 'Bốn mươi mốt gồm 4 chục và 1 đơn vị: viết là 41.',
    }),
    chon(1, 'Điền dấu: 39 ... 42', ['>', '<', '='], 1, {
      giai: '39 có 3 chục, 42 có 4 chục nên 39 < 42.',
    }),
    noi(1, 'Nối cách đọc với số.', [['bảy mươi lăm', '75'], ['năm mươi bảy', '57'], ['bảy mươi', '70'], ['năm mươi', '50']], {
      giai: 'Đọc hàng chục trước rồi đến hàng đơn vị: bảy mươi lăm là 75, năm mươi bảy là 57.',
    }),
    dien(1, 'Số liền sau của 49 là ___.', [50], {
      hinh: { h: 90, ve: tiaVe(16, 296, 34, 46, 52, 1, { 50: '?' }) },
      giai: '49 thêm 1 là 50.',
    }),
    chonO(1, 'Chạm vào các bông hoa ghi số tròn chục.', [20, 25, 60, 66, 90, 9].map((t) => ({ anh: 'flower', t })), [0, 2, 4], {
      cot: 3, kieu: 'vat',
      giai: 'Số tròn chục có hàng đơn vị là 0: 20, 60, 90.',
    }),
    dungSai(1, '60 bằng 6 chục.', true, {
      hinh: { ve: queTinh(6, 0, 30, 100) },
      giai: 'Đúng. 6 bó que, mỗi bó 10 que, là 60 que.',
    }),
    dien(1, 'Mỗi hàng có 10 viên bi. Có tất cả ___ viên bi.', [23], {
      hinh: { h: 110, ve: hangAnh('marble', 23, 10, 12, 8, 26, 4) },
      giai: '2 hàng đầy là 20 viên, hàng cuối có 3 viên: 23 viên bi.',
    }),
    xep(1, 'Xếp các số theo thứ tự từ bé đến lớn.', ['28', '32', '82', '83'], {
      giai: '28 có 2 chục, 32 có 3 chục, 82 và 83 có 8 chục (82 < 83).',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dien(2, '___ = 90 + 4', [94], {
      giai: '9 chục và 4 đơn vị là 94.',
    }),
    chonO(2, 'Chạm vào các số lớn hơn 75.', [57, 76, 70, 85, 75, 92, 67, 79], [1, 3, 5, 7], {
      cot: 4,
      giai: 'Các số lớn hơn 75: 76, 85, 92, 79. Số 75 bằng 75 nên không lấy.',
    }),
    bang(2, 'Hoàn thành bảng.', ['Số', 'Chục', 'Đơn vị'], [['46', null, null], [null, '3', '8'], ['90', null, null]], [4, 6, 38, 9, 0], {
      giai: '46 gồm 4 chục 6 đơn vị; 3 chục 8 đơn vị là 38; 90 gồm 9 chục 0 đơn vị.',
    }),
    chon(2, 'Số lớn nhất trong các số 68, 86, 80, 66 là:', ['66', '68', '80', '86'], 3, {
      giai: '86 và 80 có 8 chục; 86 có 6 đơn vị nhiều hơn. Số lớn nhất là 86.',
    }),
    dien(2, 'Viết tiếp các số tròn chục: 30, 40, 50, ___, ___', [60, 70], {
      giai: 'Mỗi lần thêm 1 chục: 50, 60, 70.',
    }),
    chon(2, 'Ô có dấu ? trong bảng số là số mấy?', ['47', '57', '58', '67'], 1, {
      hinh: { h: 80, ve: bangSo(15, 8, 10, 29, 30, Array.from({ length: 20 }, (_, i) => (41 + i === 57 ? { t: '?', chu: '?' } : 41 + i))) },
      giai: 'Hàng dưới là các số từ 51 đến 60. Ô ? đứng sau 56 và trước 58 nên là 57.',
    }),
    dungSai(2, 'Số 34 đọc là "ba mươi bốn" và 34 < 43.', true, {
      giai: 'Đúng. 34 đọc là ba mươi bốn; 34 có 3 chục, 43 có 4 chục nên 34 < 43.',
    }),
    dien(2, 'Lan có 3 chục cái kẹo. Hà có 28 cái kẹo. Bạn có nhiều kẹo hơn có ___ cái kẹo.', [30], {
      hinh: { h: 120, ve: anh('candy', 40, 6, 70) + chu(75, 108, 'Lan: 3 chục', { s: 17, a: 'middle' }) + anh('candy', 210, 6, 70) + chu(245, 108, 'Hà: 28', { s: 17, a: 'middle' }) },
      giai: '3 chục là 30. 30 > 28 nên Lan có nhiều kẹo hơn, có 30 cái.',
    }),
    chon(2, 'Trong số 61, chữ số 6 chỉ:', ['1', '6', '60', '61'], 2, {
      giai: 'Chữ số 6 ở hàng chục, chỉ 6 chục, tức là 60.',
    }),
    tiaSo(2, 'Bấm vào các số còn thiếu trên tia số.', 40, 50, 1, [43, 47, 50], {
      giai: 'Đếm thêm 1 từ 40: 40, 41, 42, 43, …, 49, 50.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    chonO(3, 'Chạm vào các con gà ghi số lớn hơn 40 và bé hơn 50.', [45, 54, 40, 49, 51, 41].map((t) => ({ anh: 'hen', t })), [0, 3, 5], {
      cot: 3, kieu: 'vat',
      giai: 'Số lớn hơn 40 và bé hơn 50 có 4 chục (trừ 40): 45, 49, 41.',
    }),
    dien(3, 'Số có hai chữ số giống nhau, lớn hơn 80 và bé hơn 90 là ___.', [88], {
      giai: 'Số lớn hơn 80 và bé hơn 90 có 8 chục. Hai chữ số giống nhau thì là 88.',
    }),
    chonNhieu(3, 'Dùng 2 trong 3 thẻ 2, 5, 7 để lập số có hai chữ số khác nhau. Chọn tất cả các số lập được mà lớn hơn 50.', ['52', '57', '25', '72', '75', '27'], [0, 1, 3, 4], {
      giai: 'Số lớn hơn 50 phải có hàng chục là 5 hoặc 7: 52, 57, 72, 75.',
    }),
    dien(3, 'Số liền trước của số tròn chục bé nhất có hai chữ số là ___.', [9], {
      giai: 'Số tròn chục bé nhất có hai chữ số là 10. Số liền trước của 10 là 9.',
    }),
    xep(3, 'Xếp các số theo thứ tự từ lớn đến bé.', ['97', '79', '77', '70', '7'], {
      giai: '97 có 9 chục lớn nhất; 79 > 77 > 70 (cùng 7 chục); 7 bé nhất.',
    }),
    chon(3, 'Mỗi hộp có 10 cái bút chì. Có 6 hộp và 4 cái bút lẻ. Có tất cả bao nhiêu cái bút?', ['10', '46', '60', '64'], 3, {
      hinh: {
        h: 120,
        ve: Array.from({ length: 6 }, (_, i) => `<rect x="${8 + i * 44}" y="14" width="40" height="70" rx="6" fill="#eef5ff" stroke="${C.ink}" stroke-width="1.5"/>${anh('pencil', 10 + i * 44, 22, 36, 44)}${chu(28 + i * 44, 98, '10', { s: 13, a: 'middle', c: C.mute })}`).join('') +
          hangAnh('pencil', 4, 2, 272, 18, 20, 4),
      },
      giai: '6 hộp là 6 chục cái bút, thêm 4 cái lẻ: 64 cái bút.',
    }),
    dungSai(3, 'Có 9 số tròn chục có hai chữ số.', true, {
      giai: 'Đúng. Đó là 10, 20, 30, 40, 50, 60, 70, 80, 90.',
    }),
    dien(3, 'Từ 41 đến 50 có ___ số (kể cả 41 và 50).', [10], {
      giai: '41, 42, 43, 44, 45, 46, 47, 48, 49, 50: có 10 số.',
    }),
    chonO(3, 'Ếch chỉ nhảy qua các ô có chữ số hàng chục là 6. Chạm vào các ô ếch nhảy qua để tới bông hoa.', [61, 16, 70, 36, 46, 65, 68, 56, 26, 59, 76, 63, 66, 60, 69, 14, 57, 84, 50, 62], [0, 5, 6, 11, 12, 13, 14, 19], {
      cot: 5, dau: 'frog', cuoi: 'flower',
      giai: 'Số có hàng chục là 6: 61, 65, 68, 63, 66, 60, 69, 62. Số 16, 36, 46, 56, 26, 76 có 6 ở hàng đơn vị nên không lấy.',
    }),
    dien(3, 'Số lớn nhất có hai chữ số mà chữ số hàng chục là 4 là ___.', [49], {
      giai: 'Hàng chục là 4, hàng đơn vị lớn nhất là 9: số đó là 49.',
    }),
  ],
} satisfies Bai;
