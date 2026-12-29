import { chon, chonCanh, chonNhieu, chonO, dien, dienHinh, dungSai, noi, xep, type Bai } from '../kieu';
import { anh, bangSo, C, chu, hangAnh, nhan, o, queTinh } from '../ve';
import { dienDuoi, tiaDien } from './ve-do-dai';

/* Bài 24. Luyện tập chung (ôn Bài 21–23) — Chặng 1: đọc, viết, cấu tạo số · Chặng 2: so sánh, bảng số · Chặng 3: vận dụng, nâng cao. */

const tia = (chang: 1 | 2 | 3, de: string, r: ReturnType<typeof tiaDien>, giai: string) => dienHinh(chang, de, r.hinh, r.o, { giai });
/** Vườn hoa / sân gà: [tâm x, tâm y, số]. */
const HOA: [number, number, number][] = [[56, 50, 20], [160, 42, 25], [264, 52, 60], [62, 146, 66], [162, 140, 90], [262, 150, 9]];
const GA: [number, number, number][] = [[58, 50, 45], [160, 56, 54], [262, 48, 40], [70, 150, 49], [170, 144, 51], [266, 152, 41]];
/** Bảng Số – Chục – Đơn vị: null là ô trống. */
const BANG_CDV: (string | null)[][] = [['46', null, null], [null, '3', '8'], ['90', null, null]];
const DAP_CDV = [4, 6, 38, 9, 0];
const oCDV = BANG_CDV.flatMap((r, i) => r.map((c, k) => (c === null ? { x: 40 + k * 90, y: 45 + i * 52, w: 60, h: 42 } : null)).filter((x) => x !== null));

export default {
  so: 24,
  ten: 'Bài 24: Luyện tập chung',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Có bao nhiêu que tính?', ['10', '37', '70', '73'], 3, {
      hinh: { ve: queTinh(7, 3, 30, 100) },
      giai: '7 bó là 7 chục, thêm 3 que rời: 73.',
    }),
    dienHinh(1, '82 gồm mấy chục và mấy đơn vị? Điền vào ô.',
      { h: 190, ve: queTinh(8, 2, 10, 96) + o(34, 126, 52, 50, '', 'trong') + chu(92, 158, 'chục', { s: 18 }) + o(166, 126, 52, 50, '', 'trong') + chu(224, 158, 'đơn vị', { s: 18 }) },
      [{ x: 34, y: 126, w: 52, h: 50, dap: 8 }, { x: 166, y: 126, w: 52, h: 50, dap: 2 }], {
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
    tia(1, 'Số liền sau của 49 là số nào? Điền vào ô trên tia số.', tiaDien(46, 52, 1, [50]), '49 thêm 1 là 50.'),
    chonCanh(1, 'Chạm vào các bông hoa ghi số tròn chục.', {
        h: 214,
        ve: `<rect x="6" y="6" width="308" height="202" rx="20" fill="#fff" stroke="${C.green}" stroke-width="2"/><path d="M8 198 Q 80 186 160 198 T 312 196" fill="none" stroke="${C.green}" stroke-width="3"/>` +
          HOA.map(([x, y, t]) => anh('flower', x - 32, y - 32, 64) + nhan(x, y + 30, t, 13)).join(''),
      }, HOA.map(([x, y, t]) => ({ x: x - 34, y: y - 34, w: 68, h: 80, t: String(t) })), [0, 2, 4], {
      giai: 'Số tròn chục có hàng đơn vị là 0: 20, 60, 90.',
    }),
    dungSai(1, '60 bằng 6 chục.', true, {
      hinh: { ve: queTinh(6, 0, 30, 100) },
      giai: 'Đúng. 6 bó que, mỗi bó 10 que, là 60 que.',
    }),
    dienDuoi(1, 'Mỗi hàng có 10 viên bi. Có tất cả bao nhiêu viên bi?', { h: 96, ve: hangAnh('marble', 23, 10, 12, 8, 26, 4) }, [['Có tất cả', 23, 'viên bi']],
      '2 hàng đầy là 20 viên, hàng cuối có 3 viên: 23 viên bi.'),
    xep(1, 'Xếp các số theo thứ tự từ bé đến lớn.', ['28', '32', '82', '83'], {
      giai: '28 có 2 chục, 32 có 3 chục, 82 và 83 có 8 chục (82 < 83).',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dienHinh(2, 'Điền số vào ô trống.',
      { h: 160, ve: queTinh(9, 4, 8, 80) + o(66, 104, 64, 48, '', 'trong') + chu(140, 140, '= 90 + 4', { s: 30, w: 800 }) },
      [{ x: 66, y: 104, w: 64, h: 48, dap: 94 }],
      { giai: '9 chục và 4 đơn vị là 94 (9 bó que và 4 que rời).' }),
    chonO(2, 'Chạm vào các số lớn hơn 75.', [57, 76, 70, 85, 75, 92, 67, 79], [1, 3, 5, 7], {
      cot: 4,
      giai: 'Các số lớn hơn 75: 76, 85, 92, 79. Số 75 bằng 75 nên không lấy.',
    }),
    dienHinh(2, 'Hoàn thành bảng: điền số vào các ô trống.', {
        h: 202,
        ve: `<rect x="25" y="6" width="270" height="34" fill="#eef5ff" stroke="${C.line}"/>` + ['Số', 'Chục', 'Đơn vị'].map((t, k) => chu(70 + k * 90, 29, t, { s: 15, a: 'middle', c: C.mute })).join('') +
          BANG_CDV.map((r, i) => `<rect x="25" y="${40 + i * 52}" width="270" height="52" fill="#fff" stroke="${C.line}"/>` +
            r.map((c, k) => (c === null ? o(40 + k * 90, 45 + i * 52, 60, 42, '', 'trong') : chu(70 + k * 90, 74 + i * 52, c, { s: 22, w: 800, a: 'middle' }))).join('')).join('') +
          `<line x1="115" y1="6" x2="115" y2="196" stroke="${C.line}"/><line x1="205" y1="6" x2="205" y2="196" stroke="${C.line}"/>`,
      }, oCDV.map((k, i) => ({ ...k!, dap: DAP_CDV[i] })),
      { giai: '46 gồm 4 chục 6 đơn vị; 3 chục 8 đơn vị là 38; 90 gồm 9 chục 0 đơn vị.' }),
    chon(2, 'Số lớn nhất trong các số 68, 86, 80, 66 là:', ['66', '68', '80', '86'], 3, {
      giai: '86 và 80 có 8 chục; 86 có 6 đơn vị nhiều hơn. Số lớn nhất là 86.',
    }),
    tia(2, 'Viết tiếp các số tròn chục vào ô trên tia số.', tiaDien(30, 70, 10, [60, 70]), 'Mỗi lần thêm 1 chục: 30, 40, 50, 60, 70.'),
    chon(2, 'Ô có dấu ? trong bảng số là số mấy?', ['47', '57', '58', '67'], 1, {
      hinh: { h: 80, ve: bangSo(15, 8, 10, 29, 30, Array.from({ length: 20 }, (_, i) => (41 + i === 57 ? { t: '?', chu: '?' } : 41 + i))) },
      giai: 'Hàng dưới là các số từ 51 đến 60. Ô ? đứng sau 56 và trước 58 nên là 57.',
    }),
    dungSai(2, 'Số 34 đọc là "ba mươi bốn" và 34 < 43.', true, {
      giai: 'Đúng. 34 đọc là ba mươi bốn; 34 có 3 chục, 43 có 4 chục nên 34 < 43.',
    }),
    dienDuoi(2, 'Lan có 3 chục cái kẹo. Hà có 28 cái kẹo. Bạn có nhiều kẹo hơn có bao nhiêu cái kẹo?',
      { h: 118, ve: anh('candy', 40, 6, 70) + chu(75, 108, 'Lan: 3 chục', { s: 17, a: 'middle' }) + anh('candy', 210, 6, 70) + chu(245, 108, 'Hà: 28', { s: 17, a: 'middle' }) },
      [['Bạn nhiều kẹo hơn có', 30, 'cái']], '3 chục là 30. 30 > 28 nên Lan có nhiều kẹo hơn, có 30 cái.', { cx: 222, s: 16, rong: 52 }),
    chon(2, 'Trong số 61, chữ số 6 chỉ:', ['1', '6', '60', '61'], 2, {
      giai: 'Chữ số 6 ở hàng chục, chỉ 6 chục, tức là 60.',
    }),
    tia(2, 'Điền số còn thiếu trên tia số.', tiaDien(42, 50, 1, [43, 47, 50]), 'Đếm thêm 1: 42, 43, 44, 45, 46, 47, 48, 49, 50.'),

    /* ───── Chặng 3 · Thử thách ───── */
    chonCanh(3, 'Chạm vào các con gà ghi số lớn hơn 40 và bé hơn 50.', {
        h: 214,
        ve: `<rect x="6" y="6" width="308" height="202" rx="20" fill="#fff" stroke="#e8c48a" stroke-width="2"/><path d="M14 102 H306" stroke="#e8c48a" stroke-width="2" stroke-dasharray="2 8"/>` +
          GA.map(([x, y, t]) => anh('hen', x - 34, y - 34, 68) + nhan(x + 24, y + 22, t, 13)).join(''),
      }, GA.map(([x, y, t]) => ({ x: x - 36, y: y - 36, w: 72, h: 74, t: String(t) })), [0, 3, 5], {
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
