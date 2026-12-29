import { bang, chon, chonNhieu, chonO, dien, dienHinh, dungSai, ghep, noi, xep, type Bai } from '../kieu';
import { anh, C, chu, muiTen, o, queTinh } from '../ve';
import { cotO, dongO, gop, kq, queBot, voiDap, type VeO } from './_cong-tru';

/* Bài 39. Ôn tập các số và phép tính trong phạm vi 100 — Chặng 1: số, cộng trừ không nhớ · Chặng 2: đặt tính, bài toán · Chặng 3: vận dụng, nâng cao. */

/** Chuỗi mũi tên: số đầu (vòng vàng) → phép → ô → phép → ô. Hai ô điền nét đứt. */
const chuoi = (dau: number, b1: string, b2: string): VeO => {
  const ds = [{ x: 132, y: 39, w: 56, h: 46 }, { x: 252, y: 39, w: 56, h: 46 }];
  return {
    ve: `<circle cx="40" cy="62" r="26" fill="${C.sun}" stroke="${C.ink}" stroke-width="2.5"/>` + chu(40, 70, dau, { s: 20, w: 800, a: 'middle' }) +
      ds.map((k) => o(k.x, k.y, k.w, k.h, '', 'trong')).join('') +
      muiTen(68, 62, 128, 62) + muiTen(190, 62, 248, 62) + chu(98, 48, b1, { s: 16, a: 'middle', c: C.blue }) + chu(219, 48, b2, { s: 16, a: 'middle', c: C.blue }),
    o: ds,
  };
};
/** Phép tính cỡ lớn giữa hình, `null` là ô điền. */
const phep = (...phan: (string | null)[]) => dongO(160, 30, phan, { s: 34, ow: 62, oh: 54 });
/** Đặt tính cột: mỗi chữ số kết quả một ô. */
const cot = (a: number, op: '+' | '-', b: number) => { const v = cotO(104, 6, a, op, b); return { v, dap: String(kq(a, op, b)).split('') }; };
/** Câu điền trên hình. */
const tren = (chang: 1 | 2 | 3, de: string, h: number, v: VeO, dap: (string | number)[], giai: string) => dienHinh(chang, de, { h, ve: v.ve }, voiDap(v, ...dap), { giai });
const tinhCot = (chang: 1 | 2 | 3, a: number, op: '+' | '-', b: number, giai: string) => {
  const { v, dap } = cot(a, op, b);
  return tren(chang, `Tính ${a} ${op === '-' ? '−' : '+'} ${b}: điền từng chữ số của kết quả vào ô.`, 150, v, dap, giai);
};

export default {
  so: 39,
  ten: 'Bài 39: Ôn tập các số và phép tính trong phạm vi 100',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Có bao nhiêu que tính?', ['85', '13', '50', '58'], 3, {
      hinh: { ve: queTinh(5, 8, 30, 100) },
      giai: '5 bó là 5 chục, thêm 8 que rời: 58 que tính.',
    }),
    tinhCot(1, 34, '+', 5, 'Đặt thẳng cột: 4 + 5 = 9 viết 9; hạ 3. Kết quả 39.'),
    tren(1, 'Có 70 que tính, bớt đi 3 bó (gạch chéo). Điền kết quả phép tính.', 160,
      gop(queBot(7, 0, 3, 0, 8, 80), dongO(160, 102, ['70 − 30 =', null], { s: 30, ow: 62, oh: 48 })), [40],
      '7 chục bớt 3 chục còn 4 chục: 70 − 30 = 40.'),
    chon(1, 'Điền dấu: 56 ... 65', ['>', '<', '='], 1, {
      giai: '56 có 5 chục, 65 có 6 chục nên 56 < 65.',
    }),
    noi(1, 'Nối phép tính với kết quả.', [['20 + 30', '50'], ['45 + 3', '48'], ['67 − 7', '60'], ['89 − 9', '80']], {
      giai: '20 + 30 = 50; 45 + 3 = 48; 67 − 7 = 60; 89 − 9 = 80.',
    }),
    tinhCot(1, 26, '+', 13, 'Cộng hàng đơn vị: 6 + 3 = 9. Cộng hàng chục: 2 + 1 = 3. Kết quả 39.'),
    chonO(1, 'Chạm vào các quả cam ghi số lớn hơn 70.', [17, 71, 70, 85, 69, 93].map((t) => ({ anh: 'orange', t })), [1, 3, 5], {
      cot: 3, kieu: 'vat',
      giai: 'Các số lớn hơn 70: 71, 85, 93. Số 70 bằng 70; 17 và 69 bé hơn 70.',
    }),
    dungSai(1, '48 − 8 = 40', true, {
      giai: 'Đúng. 8 − 8 = 0, giữ 4 chục: 48 − 8 = 40.',
    }),
    xep(1, 'Xếp các số theo thứ tự từ bé đến lớn.', ['15', '51', '55', '60'], {
      giai: '15 có 1 chục; 51 và 55 có 5 chục (51 < 55); 60 có 6 chục.',
    }),
    tren(1, 'Điền số liền trước của 80.', 100,
      gop(chu(98, 22, 'liền trước', { s: 14, a: 'middle', c: C.mute }), { ve: o(60, 30, 76, 56, '', 'trong'), o: [{ x: 60, y: 30, w: 76, h: 56 }] }, o(166, 30, 76, 56, 80, 'the', 28), muiTen(140, 58, 162, 58)), [79],
      '80 bớt 1 là 79.'),

    /* ───── Chặng 2 · Luyện tập ───── */
    tinhCot(2, 57, '-', 23, 'Trừ hàng đơn vị: 7 − 3 = 4. Trừ hàng chục: 5 − 2 = 3. Kết quả 34.'),
    dien(2, 'Lớp 1A có 32 bạn, lớp 1B có 35 bạn. Cả hai lớp có ___ bạn.', [67], {
      giai: 'Gộp hai lớp: 32 + 35 = 67 bạn.',
    }),
    tren(2, 'Cửa hàng có 68 quả bóng, đã bán 25 quả. Cửa hàng còn bao nhiêu quả bóng?', 160,
      gop(anh('ball', 125, 6, 70) + chu(160, 98, 'Có 68 quả, bán 25 quả', { s: 14, a: 'middle', c: C.mute }), dongO(160, 108, ['Còn', null, 'quả bóng'])), [43],
      'Bán đi thì bớt: 68 − 25 = 43 quả bóng.'),
    chon(2, 'Phép tính nào đúng?', ['42 + 6 = 47', '42 + 6 = 66', '42 + 6 = 48', '42 + 6 = 102'], 2, {
      giai: 'Cộng hàng đơn vị: 2 + 6 = 8, giữ 4 chục: 42 + 6 = 48.',
    }),
    bang(2, 'Tính tổng rồi điền vào bảng.', ['Số thứ nhất', 'Số thứ hai', 'Tổng'], [['30', '20', null], ['41', '7', null], ['25', '14', null]], [50, 48, 39], {
      giai: '30 + 20 = 50; 41 + 7 = 48; 25 + 14 = 39.',
    }),
    chon(2, 'Điền dấu: 40 + 5 ... 54', ['>', '<', '='], 1, {
      giai: '40 + 5 = 45, mà 45 < 54.',
    }),
    ghep(2, 'Kéo dấu + hoặc − vào chỗ trống cho đúng.', [{ nhan: '37 _ 2 = 39', dung: '+' }, { nhan: '50 _ 20 = 30', dung: '−' }], [], {
      giai: '37 + 2 = 39 (kết quả lớn hơn nên là cộng); 50 − 20 = 30 (kết quả bé hơn nên là trừ).',
    }),
    tren(2, 'Điền số vào ô trống.', 114, phep(null, '+ 20 = 60'), [40],
      'Số nào thêm 2 chục được 6 chục? 4 chục, tức là 40.'),
    dungSai(2, '65 − 5 = 15', false, {
      giai: 'Sai. 5 − 5 = 0, giữ 6 chục: 65 − 5 = 60.',
    }),
    chonO(2, 'Chạm vào các ô có kết quả bằng 50.', ['20 + 30', '70 − 20', '41 + 8', '60 − 10', '25 + 20', '90 − 40', '58 − 8', '80 − 20', '30 + 11'], [0, 1, 3, 5, 6], {
      cot: 3,
      giai: '20 + 30, 70 − 20, 60 − 10, 90 − 40, 58 − 8 đều bằng 50. Còn 41 + 8 = 49, 25 + 20 = 45, 80 − 20 = 60, 30 + 11 = 41.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    tren(3, 'Số nào bớt 12 còn 34? Điền vào ô trống.', 114, phep(null, '− 12 = 34'), [46],
      'Số nào bớt 12 còn 34? Lấy 34 + 12 = 46. Thử lại: 46 − 12 = 34.'),
    tren(3, 'Có 45 quả trứng, đã bán 2 chục quả. Còn lại bao nhiêu quả trứng?', 160,
      gop(anh('egg', 125, 6, 70) + chu(160, 98, 'Có 45 quả, bán 2 chục quả', { s: 14, a: 'middle', c: C.mute }), dongO(160, 108, ['Còn lại', null, 'quả trứng'])), [25],
      '2 chục là 20. 45 − 20 = 25 quả trứng.'),
    chonNhieu(3, 'Những phép tính nào có kết quả lớn hơn 60?', ['30 + 25', '80 − 10', '44 + 22', '99 − 40', '52 + 7'], [1, 2], {
      giai: '30 + 25 = 55; 80 − 10 = 70; 44 + 22 = 66; 99 − 40 = 59; 52 + 7 = 59. Lớn hơn 60: 70 và 66.',
    }),
    tren(3, 'Lấy 76 trừ 30 rồi cộng 12. Điền số vào các ô.', 104, chuoi(76, '−30', '+12'), [46, 58],
      '76 − 30 = 46, rồi 46 + 12 = 58.'),
    chon(3, 'Hà có 24 cái nhãn vở. Lan có nhiều hơn Hà 13 cái. Lan có bao nhiêu cái nhãn vở?', ['37', '11', '24', '35'], 0, {
      hinh: { h: 100, ve: anh('notebook', 40, 8, 70) + chu(75, 94, 'Hà: 24', { s: 16, a: 'middle' }) + anh('notebook', 210, 8, 70) + chu(245, 94, 'Lan: ?', { s: 16, a: 'middle' }) },
      giai: 'Nhiều hơn 13 cái thì cộng thêm: 24 + 13 = 37 cái.',
    }),
    dien(3, 'Số lớn nhất có hai chữ số trừ đi số bé nhất có hai chữ số được ___.', [89], {
      giai: 'Số lớn nhất có hai chữ số là 99, bé nhất là 10: 99 − 10 = 89.',
    }),
    dungSai(3, '35 + 24 = 24 + 35', true, {
      giai: 'Đúng. Đổi chỗ hai số trong phép cộng, kết quả không đổi: cùng bằng 59.',
    }),
    tren(3, 'Điền số vào các ô theo mũi tên.', 104, chuoi(15, '+20', '−10'), [35, 25],
      '15 + 20 = 35, rồi 35 − 10 = 25.'),
    xep(3, 'Xếp các phép tính theo kết quả từ bé đến lớn.', ['50 − 20', '12 + 20', '30 + 4', '45 − 10'], {
      giai: '50 − 20 = 30; 12 + 20 = 32; 30 + 4 = 34; 45 − 10 = 35.',
    }),
    chonO(3, 'Gấu chỉ đi qua các ô có kết quả bằng 70. Chạm vào các ô gấu đi qua để về nhà.', ['50 + 20', '40 + 20', '90 − 30', '80 − 10', '76 − 6', '99 − 9', '60 + 5', '30 + 40', '20 + 40', '88 − 8', '74 − 4', '95 − 25', '57 + 2', '61 + 8', '10 + 60'], [0, 3, 4, 7, 10, 11, 14], {
      cot: 3, dau: 'bear', cuoi: 'door',
      giai: 'Các ô bằng 70: 50 + 20, 80 − 10, 76 − 6, 30 + 40, 74 − 4, 95 − 25, 10 + 60. Đó là đường về nhà của gấu.',
    }),
  ],
} satisfies Bai;
