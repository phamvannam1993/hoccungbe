import { chon, chonCanh, chonNhieu, chonO, dien, dienHinh, dungSai, ghep, noi, noiNgang, phanLoai, type Bai } from '../kieu';
import { anh, bangSo, C, chu, hangAnh, khung10, nhan, o, queTinh, tachSo, tiaVe } from '../ve';

/* Bài 21. Số có hai chữ số — Chặng 1: số 11–20, số tròn chục · Chặng 2: số đến 99 · Chặng 3: vận dụng, nâng cao. */

const khayTao = (n: number) => {
  const le = n - 10;
  return `<rect x="40" y="22" width="172" height="84" rx="12" fill="#f3e6c9" stroke="#c9a66b" stroke-width="2"/>${hangAnh('apple', 10, 5, 48, 28, 28, 4)}` +
    hangAnh('apple', le, 3, 228, 28, 28, 4) + chu(126, 126, '1 khay có 10 quả', { s: 13, a: 'middle', c: C.mute });
};
const TAO: [number, number, number][] = [[52, 58, 5], [118, 44, 34], [186, 36, 9], [256, 58, 66], [76, 140, 0], [150, 112, 15], [222, 142, 99], [282, 130, 7]];
const nhomGa = (n: number) => ({ w: 200, h: 110, ve: hangAnh('chick', n, 5, 10, 8, 32, 6) });

export default {
  so: 21,
  ten: 'Bài 21: Số có hai chữ số',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Có bao nhiêu quả táo?', ['3', '10', '13', '31'], 2, {
      hinh: { h: 140, ve: khayTao(13) },
      giai: '1 khay là 1 chục quả, thêm 3 quả nữa: 1 chục và 3 là 13.',
    }),
    dienHinh(1, 'Có mấy chục, mấy que rời? Có tất cả bao nhiêu que tính?',
      { h: 196, ve: queTinh(1, 6, 10, 96) + o(20, 128, 52, 50, '', 'trong') + chu(78, 160, 'chục', { s: 17 }) +
        o(124, 128, 52, 50, '', 'trong') + chu(182, 160, 'que', { s: 17 }) + chu(226, 162, '=', { s: 26, w: 800 }) + o(250, 128, 58, 50, '', 'trong') },
      [{ x: 20, y: 128, w: 52, h: 50, dap: 1 }, { x: 124, y: 128, w: 52, h: 50, dap: 6 }, { x: 250, y: 128, w: 58, h: 50, dap: 16 }],
      { giai: '1 bó là 1 chục que, thêm 6 que rời: 16 que tính.' }),
    dienHinh(1, 'Có tất cả bao nhiêu chấm tròn?',
      { h: 168, ve: khung10(28, 14, 10, 26) + khung10(162, 14, 7, 26) + chu(93, 90, 'đầy 1 khung là 10', { s: 13, a: 'middle', c: C.mute }) + o(124, 106, 72, 54, '', 'trong') },
      [{ x: 124, y: 106, w: 72, h: 54, dap: 17 }],
      { giai: 'Một khung đầy là 10 chấm, khung kia có 7 chấm: 10 và 7 là 17.' }),
    chon(1, 'Số 15 đọc là:', ['mười năm', 'mười lăm', 'một năm', 'năm mươi'], 1, {
      giai: 'Số 15 đọc là "mười lăm". Chữ số 5 đứng sau "mười" thì đọc là "lăm".',
    }),
    noi(1, 'Nối mỗi nhóm gà con với số đúng.', [['', '12'], ['', '15'], ['', '11']], {
      giai: 'Đếm theo hàng 5: nhóm 1 có 12 con, nhóm 2 có 15 con, nhóm 3 có 11 con.',
    }, [nhomGa(12), nhomGa(15), nhomGa(11)]),
    dienHinh(1, '18 gồm 1 chục và mấy đơn vị?',
      { h: 140, ve: tachSo(160, 6, 18, 10, '?') },
      [{ x: 194, y: 80, w: 52, h: 52, dap: 8 }],
      { giai: '18 gồm 1 chục và 8 đơn vị, nên 18 = 10 + 8.' }),
    chonO(1, 'Chạm để tô đủ 14 ngôi sao.', Array.from({ length: 20 }, () => ({ anh: 'star' })), { dem: 14 }, {
      cot: 5, kieu: 'vat',
      giai: 'Tô theo hàng 5 cho dễ đếm: 5, 10, rồi thêm 4 là 14 ngôi sao.',
    }),
    dienHinh(1, 'Điền số còn thiếu trên tia số.',
      { h: 110, ve: tiaVe(10, 300, 36, 11, 19, 1, {}, [11, 12, 14, 15, 17, 18]) + [13, 16, 19].map((n) => o(10 + 8 + (n - 11) * 34.5 - 16, 50, 32, 40, '', 'trong')).join('') },
      [13, 16, 19].map((n) => ({ x: 10 + 8 + (n - 11) * 34.5 - 16, y: 50, w: 32, h: 40, dap: n })),
      { giai: 'Đếm thêm 1: 11, 12, 13, 14, 15, 16, 17, 18, 19.' }),
    chon(1, 'Có bao nhiêu que tính?', ['5', '15', '50', '55'], 2, {
      hinh: { ve: queTinh(5, 0, 30, 100) },
      giai: 'Có 5 bó, mỗi bó 10 que: 5 chục là 50 (năm mươi).',
    }),
    noiNgang(1, 'Mèo nào câu được con cá nào? Nối mèo với cá.', [
      [{ t: 'ba chục', anh: 'cat' }, { t: '30', anh: 'fish' }],
      [{ t: 'bảy chục', anh: 'cat' }, { t: '70', anh: 'fish' }],
      [{ t: 'sáu chục', anh: 'cat' }, { t: '60', anh: 'fish' }],
      [{ t: 'chín chục', anh: 'cat' }, { t: '90', anh: 'fish' }],
    ], { giai: 'Ba chục là 30, bảy chục là 70, sáu chục là 60, chín chục là 90.' }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dienHinh(2, 'Mỗi bó có 10 củ cà rốt. Đếm thêm 10 rồi điền số vào ô cuối.', {
        h: 214,
        ve: [10, 20, 30].map((n, i) => o(33 + i * 70, 158, 50, 46, n, 'trang')).join('') + o(243, 158, 50, 46, '', 'trong') + Array.from({ length: 4 }, (_, i) => {
          const x = 30 + i * 70;
          return `<rect x="${x}" y="10" width="56" height="140" rx="10" fill="#fff7e8" stroke="#e8c48a" stroke-width="1.5"/>` +
            Array.from({ length: 10 }, (_, k) => anh('carrot', x + (k % 2 ? 28 : 4), 14 + Math.floor(k / 2) * 27, 24, 26)).join('') +
            `<rect x="${x}" y="78" width="56" height="6" fill="${C.red}" opacity=".8"/>`;
        }).join(''),
      }, [{ x: 243, y: 158, w: 50, h: 46, dap: 40 }],
      { giai: 'Đếm thêm 10 mỗi bó: 10, 20, 30, 40.' }),
    dienHinh(2, 'Viết số theo số que tính vào bảng.',
      { h: 196, ve: queTinh(6, 5, 8, 80) + `<rect x="16" y="100" width="288" height="28" fill="#eef5ff" stroke="${C.line}"/><rect x="16" y="128" width="288" height="62" fill="#fff" stroke="${C.line}"/>` +
        ['Chục', 'Đơn vị', 'Viết số'].map((t, i) => chu(64 + i * 96, 120, t, { s: 14, a: 'middle', c: C.mute })).join('') +
        [0, 1, 2].map((i) => o(30 + i * 96, 134, 68, 50, '', 'trong')).join('') },
      [6, 5, 65].map((d, i) => ({ x: 30 + i * 96, y: 134, w: 68, h: 50, dap: d })),
      { giai: '6 bó là 6 chục, 5 que rời là 5 đơn vị: viết là 65.' }),
    ghep(2, 'Ghép thẻ để được cách đọc số 65.', [{ nhan: 'sáu mươi _', dung: 'lăm' }], ['năm', 'sáu'], {
      giai: '65 đọc là "sáu mươi lăm". Chữ số 5 đứng cuối đọc là "lăm".',
    }),
    chon(2, 'Trong số 47, chữ số 4 chỉ:', ['4', '7', '40', '47'], 2, {
      hinh: { ve: chu(160, 52, '47', { s: 54, w: 800, a: 'middle', c: C.blue }) + queTinh(4, 7, 66, 64) },
      giai: 'Chữ số 4 đứng ở hàng chục, chỉ 4 chục, tức là 40.',
    }),
    dienHinh(2, 'Viết số "bảy mươi mốt" vào ô chục và ô đơn vị.',
      { h: 120, ve: chu(116, 26, 'Chục', { s: 15, a: 'middle', c: C.mute }) + chu(204, 26, 'Đơn vị', { s: 15, a: 'middle', c: C.mute }) + o(82, 36, 68, 72, '', 'trong') + o(170, 36, 68, 72, '', 'trong') },
      [{ x: 82, y: 36, w: 68, h: 72, dap: 7 }, { x: 170, y: 36, w: 68, h: 72, dap: 1 }],
      { giai: 'Bảy mươi mốt gồm 7 chục và 1 đơn vị: viết là 71 (chữ số 7 đứng trước).' }),
    dienHinh(2, 'Có tất cả bao nhiêu quả trứng?', {
        h: 130,
        ve: Array.from({ length: 3 }, (_, t) => `<rect x="${16 + t * 98}" y="10" width="90" height="56" rx="8" fill="#f3e6c9" stroke="#c9a66b" stroke-width="1.6"/>` +
          Array.from({ length: 10 }, (_, k) => anh('egg', 22 + t * 98 + (k % 5) * 16.5, 14 + Math.floor(k / 5) * 25, 14, 22)).join('')).join('') +
          hangAnh('egg', 6, 6, 60, 84, 18, 6) + o(236, 74, 66, 48, '', 'trong'),
      }, [{ x: 236, y: 74, w: 66, h: 48, dap: 36 }],
      { giai: '3 khay, mỗi khay 10 quả là 30 quả, thêm 6 quả: 36 quả trứng.' }),
    dienHinh(2, 'Tách số thành chục và đơn vị. Điền số vào ô.',
      { h: 140, ve: chu(30, 52, '76 = 70 +', { s: 30, w: 800 }) + o(184, 18, 60, 48, '', 'trong') +
        chu(30, 118, '53 =', { s: 30, w: 800 }) + o(104, 84, 60, 48, '', 'trong') + chu(174, 118, '+ 3', { s: 30, w: 800 }) },
      [{ x: 184, y: 18, w: 60, h: 48, dap: 6 }, { x: 104, y: 84, w: 60, h: 48, dap: 50 }],
      { giai: '76 gồm 7 chục và 6 đơn vị: 76 = 70 + 6. 53 gồm 5 chục và 3 đơn vị: 53 = 50 + 3.' }),
    dienHinh(2, 'Điền số còn thiếu vào bảng số.',
      { h: 140, ve: bangSo(10, 10, 6, 50, 40, [51, 52, 53, 54, 55, 56, 61, 62, 63, 64, 65, 66, 71, 72, 73, 74, 75, 76].map((n) => ([53, 62, 66, 74].includes(n) ? { t: '' } : n))) +
        [53, 62, 66, 74].map((n) => { const i = [51, 52, 53, 54, 55, 56, 61, 62, 63, 64, 65, 66, 71, 72, 73, 74, 75, 76].indexOf(n); return o(10 + (i % 6) * 50 + 4, 10 + Math.floor(i / 6) * 40 + 4, 42, 32, '', 'trong'); }).join('') },
      [53, 62, 66, 74].map((n) => { const i = [51, 52, 53, 54, 55, 56, 61, 62, 63, 64, 65, 66, 71, 72, 73, 74, 75, 76].indexOf(n); return { x: 10 + (i % 6) * 50 + 4, y: 10 + Math.floor(i / 6) * 40 + 4, w: 42, h: 32, dap: n }; }),
      { giai: 'Mỗi hàng đếm thêm 1; cùng cột thì hàng dưới hơn hàng trên 10: 53, 62, 66, 74.' }),
    dienHinh(2, 'Điền số lên toa tàu (đếm lùi).', {
        h: 120,
        ve: `<line x1="10" y1="104" x2="310" y2="104" stroke="${C.mute}" stroke-width="3"/>${anh('train', 6, 28, 70, 72)}` +
          ['84', '83', '', '', '80'].map((t, i) => o(80 + i * 46, 50, 42, 44, t, t === '' ? 'trong' : 'the', 18)).join(''),
      }, [{ x: 172, y: 50, w: 42, h: 44, dap: 82 }, { x: 218, y: 50, w: 42, h: 44, dap: 81 }],
      { giai: 'Đếm lùi bớt 1 mỗi toa: 84, 83, 82, 81, 80.' }),
    dungSai(2, 'Số 57 gồm 7 chục và 5 đơn vị.', false, {
      hinh: { ve: queTinh(5, 7, 30, 100) },
      giai: 'Sai. Số 57 gồm 5 chục và 7 đơn vị (5 bó và 7 que rời).',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    chonO(3, 'Thỏ chỉ đi qua các ô có số tròn chục. Chạm vào các ô thỏ đi qua để về hang.', [30, 14, 25, 8, 61, 50, 70, 19, 33, 12, 16, 20, 47, 5, 28, 9, 80, 60, 90, 40], [0, 5, 6, 11, 16, 17, 18, 19], {
      cot: 5, dau: 'rabbit', cuoi: 'cave',
      giai: 'Số tròn chục có chữ số hàng đơn vị là 0. Đường đi: 30, 50, 70, 20, 80, 60, 90, 40.',
    }),
    phanLoai(3, 'Thả mỗi quả bóng vào đúng rổ.', [
      { t: '58', anh: 'balloon', ro: 'Còn lại' }, { t: '90', anh: 'balloon', ro: 'Tròn chục' }, { t: '77', anh: 'balloon', ro: 'Hai chữ số giống nhau' },
      { t: '13', anh: 'balloon', ro: 'Còn lại' }, { t: '40', anh: 'balloon', ro: 'Tròn chục' }, { t: '66', anh: 'balloon', ro: 'Hai chữ số giống nhau' },
    ], [{ t: 'Tròn chục', anh: 'basket' }, { t: 'Hai chữ số giống nhau', anh: 'basket' }, { t: 'Còn lại', anh: 'basket' }],
    { giai: 'Tròn chục: 90, 40. Hai chữ số giống nhau: 77, 66. Còn lại: 58, 13.' }),
    chonCanh(3, 'Hái các quả táo ghi số có hai chữ số.', {
        h: 200,
        ve: `<rect x="8" y="8" width="304" height="184" rx="22" fill="#eaf7df"/>` +
          TAO.map(([x, y, t]) => anh('apple', x - 22, y - 22, 44) + nhan(x + 16, y + 16, t, 12)).join(''),
      }, TAO.map(([x, y, t]) => ({ x: x - 27, y: y - 27, w: 54, h: 54, t: String(t) })), [1, 3, 5, 6],
      { giai: 'Số có hai chữ số: 34, 66, 15, 99. Các số 5, 9, 0, 7 chỉ có một chữ số.' }),
    chon(3, 'Số lớn nhất có hai chữ số khác nhau là:', ['89', '90', '98', '99'], 2, {
      giai: '99 có hai chữ số giống nhau nên không được chọn. Số lớn nhất còn lại là 98.',
    }),
    dienHinh(3, 'Điền số liền trước và số liền sau của 60.',
      { h: 160, ve: chu(75, 20, 'liền trước', { s: 13, a: 'middle', c: C.mute }) + chu(245, 20, 'liền sau', { s: 13, a: 'middle', c: C.mute }) +
        o(40, 28, 70, 56, '', 'trong') + o(125, 28, 70, 56, 60, 'the', 28) + o(210, 28, 70, 56, '', 'trong') + tiaVe(16, 296, 112, 57, 63, 1) },
      [{ x: 40, y: 28, w: 70, h: 56, dap: 59 }, { x: 210, y: 28, w: 70, h: 56, dap: 61 }],
      { giai: 'Liền trước 60 là số bớt đi 1: 59. Liền sau 60 là số thêm 1: 61.' }),
    dienHinh(3, 'Chữ số hàng chục là 3, chữ số hàng đơn vị hơn hàng chục 2. Viết số đó vào ô.',
      { h: 120, ve: chu(116, 26, 'Chục', { s: 15, a: 'middle', c: C.mute }) + chu(204, 26, 'Đơn vị', { s: 15, a: 'middle', c: C.mute }) + o(82, 36, 68, 72, '', 'trong') + o(170, 36, 68, 72, '', 'trong') },
      [{ x: 82, y: 36, w: 68, h: 72, dap: 3 }, { x: 170, y: 36, w: 68, h: 72, dap: 5 }],
      { giai: 'Hàng chục là 3. Hàng đơn vị: 3 thêm 2 là 5. Số đó là 35.' }),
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

