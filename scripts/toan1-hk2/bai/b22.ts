import { chon, chonCanh, chonO, dien, dienHinh, dungSai, noi, xep, type Bai } from '../kieu';
import { anh, C, chu, hangAnh, nhan, o, queTinh, tiaVe } from '../ve';

/* Bài 22. So sánh số có hai chữ số — Chặng 1: so sánh bằng que tính, đồ vật · Chặng 2: so sánh, sắp xếp · Chặng 3: vận dụng, nâng cao. */

/** Hai nhóm que tính đặt cạnh nhau (thu nhỏ 1/2), ghi số dưới mỗi nhóm. */
const haiQue = (a: number, b: number, ghiSo = true) =>
  [a, b]
    .map((n, i) => `<g transform="translate(${i * 160} 0) scale(.5)">${queTinh(Math.floor(n / 10), n % 10, 20, 120)}</g>` + (ghiSo ? chu(80 + i * 160, 104, n, { s: 22, w: 800, a: 'middle', c: C.blue }) : ''))
    .join('') + `<line x1="160" y1="10" x2="160" y2="110" stroke="${C.line}" stroke-width="2" stroke-dasharray="5 4"/>`;

const khay = (x: number, y: number) =>
  `<rect x="${x}" y="${y}" width="90" height="52" rx="8" fill="#f3e6c9" stroke="#c9a66b" stroke-width="1.6"/>` +
  Array.from({ length: 10 }, (_, k) => anh('egg', x + 6 + (k % 5) * 16.5, y + 4 + Math.floor(k / 5) * 23, 14, 21)).join('');

/** Chùm bóng bay: [tâm x, tâm y, số]. Dây bóng chụm về tay cầm ở dưới. */
const BONG: [number, number, number][] = [[58, 64, 38], [130, 50, 83], [200, 68, 58], [266, 52, 80]];
/** Bể cá: [tâm x, tâm y, số]. */
const CA: [number, number, number][] = [[64, 58, 44], [160, 52, 54], [256, 62, 40], [82, 132, 47], [180, 128, 39], [262, 136, 61]];
const HANG_SO: [string, number][] = [['27 và 72', 72], ['56 và 65', 65], ['81 và 18', 81]];

export default {
  so: 22,
  ten: 'Bài 22: So sánh số có hai chữ số',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Hình nào có nhiều que tính hơn?', ['', ''], 1, {
      giai: 'Hình A có 3 bó và 4 que (34). Hình B có 4 bó và 3 que (43). 4 chục nhiều hơn 3 chục nên hình B nhiều hơn.',
    }, [{ h: 120, ve: queTinh(3, 4, 14, 92) }, { h: 120, ve: queTinh(4, 3, 14, 92) }]),
    chon(1, 'Điền dấu: 25 ... 52', ['>', '<', '='], 1, {
      hinh: { h: 116, ve: haiQue(25, 52) },
      giai: '25 có 2 chục, 52 có 5 chục. 2 chục ít hơn 5 chục nên 25 < 52.',
    }),
    chonCanh(1, 'Chạm vào quả bóng ghi số lớn nhất.', {
        h: 200,
        ve: `<rect x="6" y="6" width="308" height="188" rx="20" fill="#fff" stroke="${C.sky}" stroke-width="2"/>` +
          BONG.map(([x, y]) => `<path d="M${x} ${y + 30} Q${x + 8} ${y + 90} 160 182" fill="none" stroke="${C.mute}" stroke-width="1.5"/>`).join('') +
          `<circle cx="160" cy="182" r="6" fill="${C.red}"/>` + BONG.map(([x, y, t]) => anh('balloon', x - 34, y - 34, 68) + nhan(x, y - 4, t, 15)).join(''),
      }, BONG.map(([x, y, t]) => ({ x: x - 32, y: y - 34, w: 64, h: 66, t: String(t) })), [1], {
      giai: 'So sánh hàng chục trước: 83 và 80 cùng có 8 chục; 83 có 3 đơn vị nhiều hơn 0 đơn vị. Số lớn nhất là 83.',
    }),
    dienHinh(1, 'Trong hai số 47 và 74, số nào lớn hơn? Điền vào ô.',
      { h: 172, ve: haiQue(47, 74) + chu(150, 152, 'Số lớn hơn là', { s: 18, a: 'end' }) + o(160, 120, 62, 46, '', 'trong') },
      [{ x: 160, y: 120, w: 62, h: 46, dap: 74 }],
      { giai: '74 có 7 chục, 47 có 4 chục. 7 chục nhiều hơn nên 74 lớn hơn.' }),
    dungSai(1, '36 > 63', false, {
      hinh: { h: 116, ve: haiQue(36, 63) },
      giai: 'Sai. 36 có 3 chục, 63 có 6 chục nên 36 < 63.',
    }),
    chon(1, 'Điền dấu: 40 ... 4 chục', ['>', '<', '='], 2, {
      hinh: { ve: queTinh(4, 0, 30, 100) },
      giai: '4 chục chính là 40, nên 40 = 4 chục.',
    }),
    chonO(1, 'Chạm vào các số bé hơn 30.', [12, 35, 29, 30, 8, 41, 27, 33], [0, 2, 4, 6], {
      cot: 4,
      giai: 'Các số bé hơn 30: 12, 29, 8, 27. Số 30 bằng 30 nên không bé hơn.',
    }),
    noi(1, 'Nối mỗi cặp số với dấu đúng.', [['45 ... 54', '<'], ['61 ... 16', '>'], ['70 ... 70', '=']], {
      giai: '45 < 54 (4 chục ít hơn 5 chục); 61 > 16 (6 chục nhiều hơn 1 chục); 70 = 70.',
    }),
    chon(1, 'Bên nào có nhiều quả trứng hơn?', ['Bên trái', 'Bên phải', 'Bằng nhau'], 1, {
      hinh: {
        ve: khay(20, 10) + hangAnh('egg', 8, 4, 30, 72, 18, 6) + khay(200, 10) + khay(200, 74) + anh('egg', 172, 52, 18) +
          `<line x1="160" y1="6" x2="160" y2="150" stroke="${C.line}" stroke-width="2" stroke-dasharray="5 4"/>` +
          chu(80, 152, 'Bên trái', { s: 14, a: 'middle', c: C.mute }) + chu(245, 152, 'Bên phải', { s: 14, a: 'middle', c: C.mute }),
      },
      giai: 'Bên trái: 1 khay 10 quả và 8 quả là 18 quả. Bên phải: 2 khay là 20 quả và 1 quả là 21 quả. 21 > 18.',
    }),
    xep(1, 'Xếp các số theo thứ tự từ bé đến lớn.', ['19', '31', '46', '64'], {
      giai: 'So sánh hàng chục: 1 chục, 3 chục, 4 chục, 6 chục. Thứ tự: 19, 31, 46, 64.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    chon(2, 'Điền dấu: 67 ... 62', ['>', '<', '='], 0, {
      hinh: { h: 116, ve: haiQue(67, 62) },
      giai: 'Cùng 6 chục, so sánh đơn vị: 7 > 2 nên 67 > 62.',
    }),
    dien(2, 'Số lớn nhất trong các số 39, 93, 79, 90 là ___.', [93], {
      giai: 'Số có 9 chục là 93 và 90; 93 có 3 đơn vị nhiều hơn. Số lớn nhất là 93.',
    }),
    dien(2, 'Số bé nhất trong các số 54, 45, 50, 59 là ___.', [45], {
      giai: '45 có 4 chục, các số còn lại có 5 chục. Số bé nhất là 45.',
    }),
    chonO(2, 'Chạm vào các số lớn hơn 60 và bé hơn 70.', Array.from({ length: 20 }, (_, i) => 51 + i), [10, 11, 12, 13, 14, 15, 16, 17, 18], {
      cot: 10,
      giai: 'Các số lớn hơn 60 và bé hơn 70: 61, 62, 63, 64, 65, 66, 67, 68, 69. Không lấy 60 và 70.',
    }),
    xep(2, 'Xếp các số theo thứ tự từ lớn đến bé.', ['88', '80', '58', '50', '8'], {
      giai: '88 và 80 có 8 chục (88 lớn hơn), 58 và 50 có 5 chục (58 lớn hơn), 8 chỉ có một chữ số nên bé nhất.',
    }),
    dienHinh(2, 'Điền số vào ô cho đúng. Nhìn tia số để kiểm tra.',
      { h: 136, ve: chu(132, 48, '40 <', { s: 30, w: 800, a: 'end' }) + o(140, 12, 58, 48, '', 'trong') + chu(206, 48, '< 42', { s: 30, w: 800 }) +
        tiaVe(16, 296, 96, 38, 44, 1, {}, [38, 39, 40, 42, 43, 44]) },
      [{ x: 140, y: 12, w: 58, h: 48, dap: 41 }],
      { giai: 'Số lớn hơn 40 và bé hơn 42 là 41. Trên tia số, 41 nằm giữa 40 và 42.' }),
    chon(2, 'An có 35 viên bi, Bình có 53 viên bi. Bạn nào có nhiều bi hơn?', ['An', 'Bình'], 1, {
      hinh: {
        h: 130,
        ve: anh('marble', 30, 14, 70) + chu(65, 112, 'An: 35', { s: 20, a: 'middle' }) + anh('marble', 220, 14, 70) + chu(255, 112, 'Bình: 53', { s: 20, a: 'middle' }),
      },
      giai: '53 có 5 chục, 35 có 3 chục nên 53 > 35. Bình có nhiều bi hơn.',
    }),
    dienHinh(2, 'Trong mỗi cặp, viết số lớn hơn vào ô.', {
        h: 204,
        ve: `<rect x="30" y="6" width="260" height="32" fill="#eef5ff" stroke="${C.line}"/>` + chu(100, 28, 'Hai số', { s: 15, a: 'middle', c: C.mute }) + chu(228, 28, 'Số lớn hơn', { s: 15, a: 'middle', c: C.mute }) +
          HANG_SO.map(([t], i) => `<rect x="30" y="${38 + i * 54}" width="260" height="54" fill="#fff" stroke="${C.line}"/>` + chu(100, 72 + i * 54, t, { s: 21, a: 'middle' }) + o(196, 43 + i * 54, 64, 44, '', 'trong')).join('') +
          `<line x1="166" y1="6" x2="166" y2="200" stroke="${C.line}"/>`,
      }, HANG_SO.map(([, d], i) => ({ x: 196, y: 43 + i * 54, w: 64, h: 44, dap: d })),
      { giai: 'So sánh hàng chục: 72 > 27, 65 > 56, 81 > 18.' }),
    dungSai(2, 'Số 70 bé hơn số 69.', false, {
      hinh: { h: 90, ve: tiaVe(16, 296, 34, 66, 72, 1) },
      giai: 'Sai. 70 có 7 chục, 69 có 6 chục nên 70 > 69. Trên tia số, 70 đứng sau 69.',
    }),
    chonCanh(2, 'Chạm vào các con cá ghi số lớn hơn 45.', {
        h: 190,
        ve: `<rect x="8" y="10" width="304" height="172" rx="16" fill="#fff" stroke="${C.blue}" stroke-width="2.5"/><path d="M10 22 Q 84 12 160 22 T 310 22" fill="none" stroke="${C.sky}" stroke-width="3"/>` +
          `<path d="M30 182 q10 -30 0 -50 M44 182 q-8 -24 4 -40 M290 182 q-10 -28 2 -46" fill="none" stroke="${C.green}" stroke-width="3" stroke-linecap="round"/>` +
          CA.map(([x, y, t]) => anh('fish', x - 34, y - 28, 68, 56) + nhan(x, y, t, 14)).join(''),
      }, CA.map(([x, y, t]) => ({ x: x - 34, y: y - 30, w: 68, h: 60, t: String(t) })), [1, 3, 5], {
      giai: 'Các số lớn hơn 45: 54, 47, 61. Số 44, 40, 39 bé hơn 45.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dien(3, 'Số tròn chục lớn hơn 40 và bé hơn 60 là ___.', [50], {
      giai: 'Các số tròn chục: 10, 20, 30, 40, 50, 60… Số nằm giữa 40 và 60 là 50.',
    }),
    chon(3, 'Có bao nhiêu chữ số điền được vào ô trống để có 6☐ > 65?', ['3', '4', '5', '6'], 1, {
      giai: 'Cùng 6 chục nên chữ số hàng đơn vị phải lớn hơn 5: 6, 7, 8, 9. Có 4 chữ số.',
    }),
    chon(3, 'Số lớn nhất có hai chữ số giống nhau là:', ['88', '90', '98', '99'], 3, {
      giai: 'Các số có hai chữ số giống nhau: 11, 22, …, 99. Số lớn nhất là 99.',
    }),
    xep(3, 'Xếp các bạn theo số điểm từ cao xuống thấp.', ['Nam: 77', 'Lan: 72', 'Mai: 70', 'Huy: 27'], {
      giai: '77, 72, 70 cùng 7 chục: 77 > 72 > 70. Huy 27 chỉ có 2 chục nên thấp nhất.',
    }),
    dien(3, 'Số thứ nhất gồm 5 chục và 3 đơn vị. Số thứ hai là 35. Số lớn hơn là ___.', [53], {
      giai: '5 chục và 3 đơn vị là 53. 53 có 5 chục, 35 có 3 chục nên 53 lớn hơn.',
    }),
    chonO(3, 'Chạm vào các số có hai chữ số và bé hơn 15.', [3, 10, 18, 12, 15, 9, 14, 21, 11, 13], [1, 3, 6, 8, 9], {
      cot: 5,
      giai: 'Số có hai chữ số bé hơn 15: 10, 11, 12, 13, 14. Số 3 và 9 chỉ có một chữ số; 15 không bé hơn 15.',
    }),
    chon(3, 'Số nào lớn hơn 57, bé hơn 60 và có chữ số hàng đơn vị là 8?', ['48', '58', '59', '68'], 1, {
      giai: 'Số lớn hơn 57 và bé hơn 60 là 58 và 59. Số có hàng đơn vị là 8 là 58.',
    }),
    dungSai(3, 'Mọi số có hai chữ số đều lớn hơn số 9.', true, {
      giai: 'Đúng. Số có hai chữ số bé nhất là 10, mà 10 > 9.',
    }),
    chon(3, 'Thỏ có 4 chục củ cà rốt và 2 củ nữa. Gấu có 38 củ. Bạn nào có nhiều cà rốt hơn?', ['Thỏ', 'Gấu'], 0, {
      hinh: {
        h: 130,
        ve: anh('rabbit', 30, 6, 80) + chu(70, 118, '4 chục 2 củ', { s: 17, a: 'middle' }) + anh('bear', 210, 6, 80) + chu(250, 118, '38 củ', { s: 17, a: 'middle' }),
      },
      giai: 'Thỏ có 42 củ. 42 có 4 chục, 38 có 3 chục nên 42 > 38. Thỏ có nhiều hơn.',
    }),
    chonO(3, 'Cún chỉ đi qua các ô có số lớn hơn 50. Chạm vào các ô cún đi qua để tới bát cơm.', [62, 48, 15, 33, 20, 75, 51, 90, 27, 44, 19, 36, 88, 49, 12, 41, 25, 57, 66, 93], [0, 5, 6, 7, 12, 17, 18, 19], {
      cot: 5, dau: 'puppy', cuoi: 'bowl',
      giai: 'Các số lớn hơn 50: 62, 75, 51, 90, 88, 57, 66, 93. Đó là đường đi của cún.',
    }),
  ],
} satisfies Bai;
