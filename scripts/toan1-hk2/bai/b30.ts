import { bang, chon, chonCanh, chonO, dien, dienHinh, dungSai, ghep, noi, noiNgang, xep, type Bai } from '../kieu';
import { C, chu, datCot, hangAnh, tachSo } from '../ve';
import { cong, pt, queCong, vatSo } from './_cong-tru';
import { canhBong, chuoiO, cotKhuyetO, datCotO, gopO, hangO, theSo, type CoO } from './_tren-hinh';

/** Câu điền ngay trên hình: `v` đã có sẵn ô nét đứt và khung ô. */
const dh = (chang: 1 | 2 | 3, de: string, h: number, v: CoO, giai: string) => dienHinh(chang, de, { h, ve: v.ve }, v.o, { giai });

/* Bài 30. Phép cộng số có hai chữ số với số có hai chữ số (không nhớ). */

const chonPhep = (ds: [number, number][], dk: (k: number) => boolean) => ({
  o: ds.map(([a, b]) => pt(a, '+', b)),
  dung: ds.map(([a, b], i) => (dk(cong(a, b)) ? i : -1)).filter((i) => i >= 0),
});
const p7 = chonPhep([[25, 34], [31, 28], [40, 19], [26, 32], [17, 42], [33, 25]], (k) => k === 59);
const p14 = chonPhep([[35, 32], [41, 28], [52, 16], [24, 45], [60, 10], [33, 33]], (k) => k > 68);
const so25 = [20, 35, 30, 12, 41, 26];
const bong25 = canhBong(so25);

export default {
  so: 30,
  ten: 'Bài 30: Phép cộng số có hai chữ số với số có hai chữ số',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    dh(1, 'Có 23 que tính, thêm 14 que tính. Có tất cả bao nhiêu que tính? Điền vào ô.', 176,
      gopO(queCong(2, 3, 1, 4, 20), hangO(118, ['23 + 14 =', { dap: cong(23, 14) }])),
      '2 chục thêm 1 chục là 3 chục. 3 que thêm 4 que là 7 que. 23 + 14 = 37.'),
    dh(1, 'Đặt tính rồi tính: 41 + 36', 146, datCotO(122, 18, 41, '+', 36, cong(41, 36)),
      'Cộng hàng đơn vị: 1 + 6 = 7. Cộng hàng chục: 4 + 3 = 7. Được 77.'),
    chon(1, 'Kết quả của phép tính 30 + 40 là:', ['7', '34', '70', '74'], 2, {
      hinh: { ve: queCong(3, 0, 4, 0) },
      giai: '3 chục thêm 4 chục là 7 chục: 30 + 40 = 70.',
    }),
    dh(1, 'Tính nhẩm rồi điền vào ô.', 116, gopO(hangO(8, ['20 + 50 =', { dap: cong(20, 50) }]), hangO(64, ['60 + 30 =', { dap: cong(60, 30) }])),
      '2 chục + 5 chục = 7 chục = 70. 6 chục + 3 chục = 9 chục = 90.'),
    noiNgang(1, 'Thỏ nào ăn củ cà rốt nào? Tính rồi nối thỏ với cà rốt ghi kết quả.', [
      [{ t: pt(12, '+', 25), anh: 'rabbit' }, { t: String(cong(12, 25)), anh: 'carrot' }],
      [{ t: pt(34, '+', 51), anh: 'rabbit' }, { t: String(cong(34, 51)), anh: 'carrot' }],
      [{ t: pt(60, '+', 18), anh: 'rabbit' }, { t: String(cong(60, 18)), anh: 'carrot' }],
      [{ t: pt(43, '+', 43), anh: 'rabbit' }, { t: String(cong(43, 43)), anh: 'carrot' }],
    ], { giai: '12 + 25 = 37, 34 + 51 = 85, 60 + 18 = 78, 43 + 43 = 86.' }),
    dungSai(1, 'Phép tính trong hình đúng hay sai?', true, {
      hinh: { h: 140, ve: datCot(122, 18, 52, '+', 34, String(cong(52, 34))) },
      giai: 'Đúng. 2 + 4 = 6, 5 + 3 = 8: 52 + 34 = 86.',
    }),
    chonO(1, 'Chạm vào các phép tính có kết quả bằng 59.', p7.o, p7.dung, {
      cot: 3,
      giai: '25 + 34, 31 + 28, 40 + 19, 17 + 42 đều bằng 59. Còn 26 + 32 = 58, 33 + 25 = 58.',
    }),
    dh(1, 'Lớp 1A trồng được 32 cây hoa, lớp 1B trồng được 25 cây hoa. Cả hai lớp trồng được bao nhiêu cây hoa? Điền vào ô.', 170,
      gopO(vatSo('flower', 40, 10, 96, 32) + chu(160, 66, '+', { s: 34, w: 800, a: 'middle', c: C.blue }) + vatSo('flower', 190, 10, 96, 25),
        hangO(120, ['Cả hai lớp:', { dap: cong(32, 25) }, 'cây hoa'], { s: 20 })),
      '32 + 25 = 57 cây hoa.'),
    chon(1, 'Chọn dấu đúng: 24 + 13 ___ 37', ['>', '<', '='], 2, {
      giai: '24 + 13 = 37, nên 37 = 37.',
    }),
    ghep(1, 'Kéo số đúng vào chỗ trống.', [{ nhan: '40 + _ = 60', dung: '20' }], ['2', '30'], {
      giai: '4 chục thêm 2 chục được 6 chục: 40 + 20 = 60.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dh(2, 'Đặt tính rồi tính: 15 + 72', 146, datCotO(122, 18, 15, '+', 72, cong(15, 72)),
      '5 + 2 = 7, 1 + 7 = 8. Được 87.'),
    dh(2, 'Điền số vào ô theo mũi tên.', 110, chuoiO([21, { dap: cong(21, 30) }, { dap: cong(cong(21, 30), 15) }], ['+ 30', '+ 15'], 40),
      '21 + 30 = 51, rồi 51 + 15 = 66.'),
    bang(2, 'Điền số vào ô trống.', ['Số', 'Thêm', 'Được'], [['34', '25', null], [null, '21', '63'], ['50', null, '88']], [cong(34, 25), 42, 38], {
      giai: '34 + 25 = 59. 42 + 21 = 63. 50 + 38 = 88.',
    }),
    chonO(2, 'Chạm vào các phép tính có kết quả lớn hơn 68.', p14.o, p14.dung, {
      cot: 3,
      giai: '41 + 28 = 69, 24 + 45 = 69, 60 + 10 = 70 lớn hơn 68. Còn lại bằng 67, 68, 66.',
    }),
    dh(2, 'Rổ thứ nhất có 45 quả trứng, rổ thứ hai có 30 quả trứng. Điền phép tính tìm số trứng cả hai rổ.', 170,
      gopO(vatSo('egg', 50, 12, 90, 45) + chu(160, 66, '+', { s: 34, w: 800, a: 'middle', c: C.blue }) + vatSo('egg', 190, 12, 90, 30),
        hangO(118, ['45 +', { dap: 30 }, '=', { dap: cong(45, 30) }])),
      'Gộp hai rổ: 45 + 30 = 75 quả trứng.'),
    xep(2, 'Xếp các phép tính theo kết quả từ bé đến lớn.', [pt(10, '+', 15), pt(20, '+', 11), pt(34, '+', 12), pt(51, '+', 20)], {
      giai: '10 + 15 = 25, 20 + 11 = 31, 34 + 12 = 46, 51 + 20 = 71.',
    }),
    dienHinh(2, 'Số nào cộng với 23 thì được 68? Điền vào ô trống trên sơ đồ.', { h: 140, ve: tachSo(160, 6, 68, '?', 23) },
      [{ x: 74, y: 80, w: 52, h: 52, dap: cong(45, 23) === 68 ? 45 : -1 }],
      { giai: '45 + 23 = 68 nên số cần điền là 45.' }),
    dungSai(2, 'Bạn Hà đặt tính rồi tính như hình. Bạn Hà làm đúng hay sai?', false, {
      hinh: { h: 140, ve: datCot(122, 18, 26, '+', 31, '47') },
      giai: 'Sai. 6 + 1 = 7, 2 + 3 = 5: 26 + 31 = 57, không phải 47.',
    }),
    noi(2, 'Nối hai phép tính có kết quả bằng nhau.', [[pt(20, '+', 30), pt(10, '+', 40)], [pt(15, '+', 21), pt(12, '+', 24)], [pt(33, '+', 44), pt(41, '+', 36)]], {
      giai: '20 + 30 = 10 + 40 = 50. 15 + 21 = 12 + 24 = 36. 33 + 44 = 41 + 36 = 77.',
    }),
    chon(2, 'Mẹ mua 2 chục quả trứng gà và 12 quả trứng vịt. Mẹ mua tất cả bao nhiêu quả trứng?', ['14', '22', '32', '212'], 2, {
      hinh: { h: 100, ve: [0, 1].map((t) => `<rect x="${12 + t * 92}" y="14" width="86" height="48" rx="8" fill="#f3e6c9" stroke="#c9a66b" stroke-width="1.5"/>` + hangAnh('egg', 10, 5, 16 + t * 92, 18, 16, 1)).join('') + chu(98, 84, '2 chục quả', { s: 14, a: 'middle', c: C.mute }) + hangAnh('egg', 12, 6, 200, 18, 16, 2) + chu(254, 84, '12 quả', { s: 14, a: 'middle', c: C.mute }) },
      giai: '2 chục là 20. 20 + 12 = 32 quả trứng.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dh(3, 'Điền chữ số còn thiếu vào ô.', 150, cotKhuyetO(106, 10, '4?', '+', '?2', String(cong(44, 32)), [4, 3]),
      'Hàng đơn vị: mấy cộng 2 bằng 6? Là 4. Hàng chục: 4 cộng mấy bằng 7? Là 3. Phép tính 44 + 32 = 76.'),
    dh(3, 'Dùng ba số 24, 53, 77 viết phép cộng đúng.', 130, gopO(theSo([24, 53, 77]), hangO(76, ['24 +', { dap: 53 }, '=', { dap: cong(24, 53) }])),
      '24 + 53 = 77.'),
    chon(3, 'Số nào cộng với 30 được 85?', ['50', '55', '58', '115'], 1, {
      giai: '55 + 30 = 85 (5 chục thêm 3 chục là 8 chục, hàng đơn vị giữ 5).',
    }),
    dh(3, 'Bến xe có 21 ô tô. Có thêm 13 ô tô vào bến, rồi thêm 4 ô tô nữa. Bến xe có tất cả bao nhiêu ô tô? Điền vào ô.', 170,
      gopO(vatSo('car', 20, 14, 90, 21) + chu(128, 66, '+', { s: 30, w: 800, a: 'middle', c: C.blue }) + vatSo('car', 146, 14, 70, 13) + chu(232, 66, '+', { s: 30, w: 800, a: 'middle', c: C.blue }) + hangAnh('car', 4, 2, 250, 30, 30, 4),
        hangO(120, ['Có tất cả', { dap: cong(cong(21, 13), 4) }, 'ô tô'], { s: 20 })),
      '21 + 13 = 34, rồi 34 + 4 = 38 ô tô.'),
    chonCanh(3, 'Bé cầm chùm bóng. Chạm vào hai quả bóng có tổng bằng 50.', bong25.hinh, bong25.vat, [so25.indexOf(20), so25.indexOf(30)], {
      giai: '20 + 30 = 50. Các cặp khác không có tổng bằng 50.',
    }),
    chon(3, 'Số lớn nhất điền được vào ô để 52 + ? < 60 là:', ['6', '7', '8', '9'], 1, {
      giai: '52 + 7 = 59 bé hơn 60. 52 + 8 = 60 không bé hơn 60. Vậy số lớn nhất là 7.',
    }),
    dh(3, 'Tính 30 + 20 + 40: điền số vào ô theo mũi tên.', 110, chuoiO([30, { dap: cong(30, 20) }, { dap: cong(cong(30, 20), 40) }], ['+ 20', '+ 40'], 40),
      '30 + 20 = 50, rồi 50 + 40 = 90.'),
    dungSai(3, 'Đổi chỗ hai số trong phép cộng thì kết quả không đổi: 45 + 32 = 32 + 45.', cong(45, 32) === cong(32, 45), {
      giai: 'Đúng. 45 + 32 = 77 và 32 + 45 = 77.',
    }),
    ghep(3, 'Kéo chữ số đúng vào mỗi chỗ trống.', [{ nhan: '2_ + 54 = 77', dung: '3' }, { nhan: '_1 + 16 = 57', dung: '4' }], ['5', '2'], {
      giai: '23 + 54 = 77. 41 + 16 = 57.',
    }),
    dh(3, 'Một số cộng với 26 thì được 89. Điền số đó vào ô.', 110, chuoiO([{ dap: cong(63, 26) === 89 ? 63 : -1 }, 89], ['+ 26'], 40, 220, 50),
      '63 + 26 = 89. Số đó là 63.'),
  ],
} satisfies Bai;

