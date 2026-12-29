import { bang, chon, chonNhieu, chonO, dien, dungSai, ghep, noi, tiaSo, type Bai } from '../kieu';
import { anh, bangSo, C, chu, hangAnh, khung10, o, queTinh, tachSo, tiaVe } from '../ve';

/* Bài 21. Số có hai chữ số — Chặng 1: số 11–20, số tròn chục · Chặng 2: số đến 99 · Chặng 3: vận dụng, nâng cao. */

const khayTao = (n: number) => {
  const le = n - 10;
  return `<rect x="40" y="22" width="172" height="84" rx="12" fill="#f3e6c9" stroke="#c9a66b" stroke-width="2"/>${hangAnh('apple', 10, 5, 48, 28, 28, 4)}` +
    hangAnh('apple', le, 3, 228, 28, 28, 4) + chu(126, 126, '1 khay có 10 quả', { s: 13, a: 'middle', c: C.mute });
};
const nhomGa = (n: number) => ({ w: 200, h: 110, ve: hangAnh('chick', n, 5, 10, 8, 32, 6) });

export default {
  so: 21,
  ten: 'Bài 21: Số có hai chữ số',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Có bao nhiêu quả táo?', ['31', '13', '10', '3'], 1, {
      hinh: { h: 140, ve: khayTao(13) },
      giai: '1 khay là 1 chục quả, thêm 3 quả nữa: 1 chục và 3 là 13.',
    }),
    dien(1, 'Có ___ chục và ___ que tính rời. Có tất cả ___ que tính.', [1, 6, 16], {
      hinh: { ve: queTinh(1, 6, 30, 100) },
      giai: '1 bó là 1 chục que, thêm 6 que rời: 16 que tính.',
    }),
    dien(1, 'Có tất cả ___ chấm tròn.', [17], {
      hinh: { h: 110, ve: khung10(28, 20, 10, 26) + khung10(162, 20, 7, 26) + chu(93, 100, 'đầy 1 khung là 10', { s: 13, a: 'middle', c: C.mute }) },
      giai: 'Một khung đầy là 10 chấm, khung kia có 7 chấm: 10 và 7 là 17.',
    }),
    chon(1, 'Số 15 đọc là:', ['mười năm', 'mười lăm', 'một năm', 'năm mươi'], 1, {
      giai: 'Số 15 đọc là "mười lăm". Chữ số 5 đứng sau "mười" thì đọc là "lăm".',
    }),
    noi(1, 'Nối mỗi nhóm gà con với số đúng.', [['Nhóm 1', '12'], ['Nhóm 2', '15'], ['Nhóm 3', '11']], {
      giai: 'Đếm theo hàng 5: nhóm 1 có 12 con, nhóm 2 có 15 con, nhóm 3 có 11 con.',
    }, [nhomGa(12), nhomGa(15), nhomGa(11)]),
    dien(1, '18 = 10 + ___', [8], {
      hinh: { h: 140, ve: tachSo(160, 6, 18, 10, '?') },
      giai: '18 gồm 1 chục và 8 đơn vị, nên 18 = 10 + 8.',
    }),
    chonO(1, 'Chạm để tô đủ 14 ngôi sao.', Array.from({ length: 20 }, () => ({ anh: 'star' })), { dem: 14 }, {
      cot: 5, kieu: 'vat',
      giai: 'Tô theo hàng 5 cho dễ đếm: 5, 10, rồi thêm 4 là 14 ngôi sao.',
    }),
    tiaSo(1, 'Bấm vào các số còn thiếu trên tia số.', 10, 20, 1, [13, 16, 19], {
      giai: 'Đếm thêm 1 từ 10: 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20.',
    }),
    chon(1, 'Có bao nhiêu que tính?', ['5', '50', '15', '55'], 1, {
      hinh: { ve: queTinh(5, 0, 30, 100) },
      giai: 'Có 5 bó, mỗi bó 10 que: 5 chục là 50 (năm mươi).',
    }),
    noi(1, 'Nối cách đọc với số.', [['ba chục', '30'], ['bảy chục', '70'], ['sáu chục', '60'], ['chín chục', '90']], {
      giai: 'Ba chục là 30, bảy chục là 70, sáu chục là 60, chín chục là 90.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dien(2, 'Mỗi bó có 10 củ cà rốt. 4 bó có ___ củ cà rốt.', [40], {
      hinh: {
        ve: Array.from({ length: 4 }, (_, i) => {
          const x = 30 + i * 70;
          return `<rect x="${x}" y="10" width="56" height="140" rx="10" fill="#fff7e8" stroke="#e8c48a" stroke-width="1.5"/>` +
            Array.from({ length: 10 }, (_, k) => anh('carrot', x + (k % 2 ? 28 : 4), 14 + Math.floor(k / 2) * 27, 24, 26)).join('') +
            `<rect x="${x}" y="78" width="56" height="6" fill="${C.red}" opacity=".8"/>`;
        }).join(''),
      },
      giai: 'Đếm thêm 10 mỗi bó: 10, 20, 30, 40.',
    }),
    bang(2, 'Viết số theo số que tính trong hình.', ['Chục', 'Đơn vị', 'Viết số'], [[null, null, null]], [6, 5, 65], {
      hinh: { ve: queTinh(6, 5, 30, 100) },
      giai: '6 bó là 6 chục, 5 que rời là 5 đơn vị: viết là 65.',
    }),
    ghep(2, 'Ghép thẻ để được cách đọc số 65.', [{ nhan: 'sáu mươi _', dung: 'lăm' }], ['năm', 'sáu'], {
      giai: '65 đọc là "sáu mươi lăm". Chữ số 5 đứng cuối đọc là "lăm".',
    }),
    chon(2, 'Trong số 47, chữ số 4 chỉ:', ['4', '40', '47', '7'], 1, {
      hinh: { ve: chu(160, 52, '47', { s: 54, w: 800, a: 'middle', c: C.blue }) + queTinh(4, 7, 66, 64) },
      giai: 'Chữ số 4 đứng ở hàng chục, chỉ 4 chục, tức là 40.',
    }),
    ghep(2, 'Kéo thẻ để viết số "bảy mươi mốt".', [{ nhan: 'Chục: _', dung: '7' }, { nhan: 'Đơn vị: _', dung: '1' }], ['0', '4'], {
      giai: 'Bảy mươi mốt gồm 7 chục và 1 đơn vị: viết là 71 (chữ số 7 đứng trước).',
    }),
    dien(2, 'Có tất cả ___ quả trứng.', [36], {
      hinh: {
        h: 130,
        ve: Array.from({ length: 3 }, (_, t) => `<rect x="${16 + t * 98}" y="10" width="90" height="56" rx="8" fill="#f3e6c9" stroke="#c9a66b" stroke-width="1.6"/>` +
          Array.from({ length: 10 }, (_, k) => anh('egg', 22 + t * 98 + (k % 5) * 16.5, 14 + Math.floor(k / 5) * 25, 14, 22)).join('')).join('') +
          hangAnh('egg', 6, 6, 90, 84, 18, 6),
      },
      giai: '3 khay, mỗi khay 10 quả là 30 quả, thêm 6 quả: 36 quả trứng.',
    }),
    dien(2, '76 = 70 + ___     53 = ___ + 3', [6, 50], {
      giai: '76 gồm 7 chục và 6 đơn vị: 76 = 70 + 6. 53 gồm 5 chục và 3 đơn vị: 53 = 50 + 3.',
    }),
    dien(2, 'Các ô A, B, C trong bảng là số mấy? A = ___, B = ___, C = ___', [63, 69, 74], {
      hinh: {
        h: 130,
        ve: bangSo(15, 12, 10, 29, 34, Array.from({ length: 30 }, (_, i) => {
          const n = 51 + i;
          return n === 63 ? { t: '', chu: 'A' } : n === 69 ? { t: '', chu: 'B' } : n === 74 ? { t: '', chu: 'C' } : n;
        })),
      },
      giai: 'Mỗi hàng đếm thêm 1; cùng cột thì hàng dưới hơn hàng trên 10: A = 63, B = 69, C = 74.',
    }),
    dien(2, 'Điền số còn thiếu (đếm lùi): 84, 83, ___, ___, 80', [82, 81], {
      hinh: {
        h: 120,
        ve: `<line x1="10" y1="104" x2="310" y2="104" stroke="${C.mute}" stroke-width="3"/>${anh('train', 6, 28, 70, 72)}` +
          ['84', '83', '?', '?', '80'].map((t, i) => o(80 + i * 46, 50, 42, 44, t, t === '?' ? 'trong' : 'the', 18)).join(''),
      },
      giai: 'Đếm lùi bớt 1 mỗi toa: 84, 83, 82, 81, 80.',
    }),
    dungSai(2, 'Số 57 gồm 7 chục và 5 đơn vị.', false, {
      hinh: { ve: queTinh(5, 7, 30, 100) },
      giai: 'Sai. Số 57 gồm 5 chục và 7 đơn vị (5 bó và 7 que rời).',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    chonO(3, 'Thỏ chỉ đi qua các ô có số tròn chục. Chạm vào các ô thỏ đi qua để về hang.', [30, 14, 25, 8, 61, 50, 70, 19, 33, 12, 16, 20, 47, 5, 28, 9, 80, 60, 90, 40], [0, 5, 6, 11, 16, 17, 18, 19], {
      cot: 5, dau: 'rabbit', cuoi: 'cave',
      giai: 'Số tròn chục có chữ số hàng đơn vị là 0. Đường đi: 30, 50, 70, 20, 80, 60, 90, 40.',
    }),
    chonO(3, 'Chạm vào các quả bóng ghi số có hai chữ số giống nhau.', [58, 66, 90, 77, 13, 44].map((t) => ({ anh: 'balloon', t })), [1, 3, 5], {
      cot: 3, kieu: 'vat',
      giai: '66, 77, 44 có chữ số hàng chục và hàng đơn vị giống nhau.',
    }),
    chonO(3, 'Chạm vào các quả táo ghi số có hai chữ số.', [5, 34, 9, 66, 0, 15, 99, 7].map((t) => ({ anh: 'apple', t })), [1, 3, 5, 6], {
      cot: 4, kieu: 'vat',
      giai: 'Số có hai chữ số: 34, 66, 15, 99. Các số 5, 9, 0, 7 chỉ có một chữ số.',
    }),
    chon(3, 'Số lớn nhất có hai chữ số khác nhau là:', ['99', '98', '90', '89'], 1, {
      giai: '99 có hai chữ số giống nhau nên không được chọn. Số lớn nhất còn lại là 98.',
    }),
    dien(3, 'Số liền trước của 60 là ___. Số liền sau của 60 là ___.', [59, 61], {
      hinh: { h: 90, ve: tiaVe(16, 296, 34, 57, 63, 1, { 59: 'A', 61: 'B' }) },
      giai: 'Liền trước 60 là số bớt đi 1: 59. Liền sau 60 là số thêm 1: 61.',
    }),
    dien(3, 'Số có chữ số hàng chục là 3, chữ số hàng đơn vị hơn hàng chục 2 đơn vị. Số đó là ___.', [35], {
      giai: 'Hàng chục là 3. Hàng đơn vị: 3 thêm 2 là 5. Số đó là 35.',
    }),
    chonNhieu(3, 'Dùng 2 trong 3 thẻ số 3, 0, 8 để lập số có hai chữ số khác nhau. Chọn tất cả các số lập được.', ['30', '38', '03', '80', '83', '08'], [0, 1, 3, 4], {
      hinh: { h: 90, ve: o(88, 20, 44, 50, 3, 'the', 26) + o(138, 20, 44, 50, 0, 'the', 26) + o(188, 20, 44, 50, 8, 'the', 26) },
      giai: 'Lập được 30, 38, 80, 83. Không có 03 và 08 vì số 0 không đứng đầu số có hai chữ số.',
    }),
    chonO(3, 'Chạm vào tất cả các số có chữ số hàng đơn vị là 8.', Array.from({ length: 40 }, (_, i) => 50 + i), [8, 18, 28, 38], {
      cot: 10,
      giai: 'Chữ số hàng đơn vị là chữ số đứng sau: 58, 68, 78, 88.',
    }),
    chon(3, 'An nói: "Số 90 có 9 chục". Mai nói: "Số 90 có 0 chục". Bạn nào nói đúng?', ['An', 'Mai'], 0, {
      hinh: { h: 120, ve: queTinh(9, 0, 20, 84) },
      giai: 'Số 90 gồm 9 chục và 0 đơn vị (9 bó que tính). An nói đúng.',
    }),
    dien(3, 'Có ___ số có hai chữ số mà hai chữ số cộng lại bằng 3.', [3], {
      giai: 'Hàng chục 1 thì hàng đơn vị 2: 12. Hàng chục 2: 21. Hàng chục 3: 30. Có 3 số.',
    }),
  ],
} satisfies Bai;

