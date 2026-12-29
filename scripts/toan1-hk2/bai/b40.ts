import { bang as bangO, chon, chonNhieu, chonO, dien, dienHinh, dungSai, xep, type Bai } from '../kieu';
import { anh, bang as bangVe, butChi, C, chu, doan, dongHo, muiTen, o, queTinh, thuoc, tiaVe, toLich } from '../ve';
import { cotO, dongO, gop, kq, toO, voiDap, type VeO } from './_cong-tru';

/* Bài 40. Luyện tập cuối năm — ôn cả năm: số đến 100, cộng trừ không nhớ, độ dài cm, giờ đúng, ngày trong tuần, hình phẳng. */

const motDH = (g: number) => ({ h: 150, ve: dongHo(160, 75, 68, g) });
const dh = (g: number) => ({ w: 120, h: 120, ve: dongHo(60, 60, 54, g) });

/** Câu điền trên hình. */
const tren = (chang: 1 | 2 | 3, de: string, h: number, v: VeO, dap: (string | number)[], giai: string) => dienHinh(chang, de, { h, ve: v.ve }, voiDap(v, ...dap), { giai });
const so = (a: number, op: '+' | '-', b: number) => String(kq(a, op, b)).split('');
const dau = (op: '+' | '-') => (op === '-' ? '−' : '+');
/** Đặt tính cột giữa hình: mỗi chữ số kết quả một ô. */
const tinhCot = (chang: 1 | 2 | 3, a: number, op: '+' | '-', b: number, giai: string) =>
  tren(chang, `Tính ${a} ${dau(op)} ${b}: điền từng chữ số của kết quả vào ô.`, 150, cotO(104, 6, a, op, b), so(a, op, b), giai);
/** Ô điền rời (vẽ nét đứt + khung). */
const oTrong = (x: number, y: number, w: number, h: number): VeO => ({ ve: o(x, y, w, h, '', 'trong'), o: [{ x, y, w, h }] });
/** Tia số 0–100 bước 10, các số `an` thành ô điền dưới vạch. */
const tiaO = (an: number[]): VeO => {
  const x = (n: number) => 18 + (n / 10) * 28.4;
  return gop(tiaVe(10, 310, 36, 0, 100, 10, {}, Array.from({ length: 11 }, (_, i) => i * 10).filter((n) => !an.includes(n))), ...an.map((n) => oTrong(x(n) - 16, 50, 32, 40)));
};

const vien = `stroke="${C.ink}" stroke-width="2"`;
const tamGiac = (x: number, y: number, s: number, f: string) => `<polygon points="${x},${y + s} ${x + s / 2},${y} ${x + s},${y + s}" fill="${f}" ${vien} stroke-linejoin="round"/>`;
const vuong = (x: number, y: number, s: number, f: string) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${f}" ${vien}/>`;
const tron = (cx: number, cy: number, r: number, f: string) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${vien}/>`;
const chuNhat = (x: number, y: number, w: number, h: number, f: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${vien}/>`;

export default {
  so: 40,
  ten: 'Bài 40: Luyện tập cuối năm',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Có bao nhiêu que tính?', ['43', '30', '34', '7'], 2, {
      hinh: { ve: queTinh(3, 4, 30, 100) },
      giai: '3 bó là 3 chục, 4 que rời là 4 đơn vị: 34 que tính.',
    }),
    tren(1, 'Có 56 que tính. Số 56 gồm mấy chục và mấy đơn vị?', 180,
      gop(queTinh(5, 6, 8, 90), oTrong(30, 118, 56, 48), chu(94, 150, 'chục', { s: 17 }), oTrong(160, 118, 56, 48), chu(224, 150, 'đơn vị', { s: 17 })), [5, 6],
      '56 có chữ số 5 ở hàng chục, chữ số 6 ở hàng đơn vị: 5 chục và 6 đơn vị.'),
    chon(1, 'Số nào lớn nhất?', ['67', '76', '59', '70'], 1, {
      giai: 'So hàng chục trước: 7 chục là lớn nhất (76 và 70). 76 có 6 đơn vị nhiều hơn 70, nên 76 lớn nhất.',
    }),
    tinhCot(1, 23, '+', 5, 'Viết 5 thẳng cột với 3. 3 cộng 5 bằng 8, hạ 2: 28.'),
    tinhCot(1, 48, '-', 6, '8 trừ 6 bằng 2, hạ 4: 48 − 6 = 42.'),
    chon(1, 'Bút chì dài mấy xăng-ti-mét?', ['6 cm', '7 cm', '8 cm', '10 cm'], 1, {
      hinh: { h: 120, ve: butChi(24, 40, 182) + thuoc(24, 64, 10, 26) },
      giai: 'Đầu bút chì đặt ở vạch 0, mũi bút ở vạch 7: bút chì dài 7 cm.',
    }),
    chon(1, 'Đồng hồ chỉ mấy giờ?', ['2 giờ', '11 giờ', '12 giờ', '10 giờ'], 3, {
      hinh: motDH(10),
      giai: 'Kim dài chỉ số 12, kim ngắn chỉ số 10: 10 giờ.',
    }),
    chon(1, 'Hôm nay là thứ Hai. Ngày mai là thứ mấy?', ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư'], 2, {
      hinh: { h: 130, ve: toLich(110, 8, 100, 'Thứ Hai', 4, 'Hôm nay') },
      giai: 'Sau thứ Hai là thứ Ba.',
    }),
    chonO(1, 'Chạm vào các quả bóng ghi số tròn chục.', [40, 45, 70, 17, 90, 9].map((t) => ({ anh: 'balloon', t })), [0, 2, 4], {
      cot: 3, kieu: 'vat',
      giai: 'Số tròn chục có chữ số hàng đơn vị là 0: 40, 70, 90.',
    }),
    tren(1, 'Trong hình có mấy hình tam giác?', 210,
      gop(tamGiac(16, 18, 52, C.peach) + vuong(88, 22, 46, C.sky) + tron(178, 45, 24, '#b9e769') + chuNhat(222, 26, 82, 40, '#d6c8ff') +
        tamGiac(30, 92, 50, C.sun) + tron(114, 118, 22, C.peach) + vuong(158, 96, 44, C.sun) + tamGiac(232, 90, 56, C.sky), dongO(160, 160, ['Có', null, 'hình tam giác'])), [3],
      'Hình tam giác có 3 cạnh, 3 góc. Đếm được 3 hình tam giác.'),

    /* ───── Chặng 2 · Luyện tập ───── */
    tren(2, 'Tính 35 + 42 và 79 − 26: điền từng chữ số của kết quả vào ô.', 150,
      gop(cotO(26, 6, 35, '+', 42), cotO(186, 6, 79, '-', 26)), [...so(35, '+', 42), ...so(79, '-', 26)],
      '35 + 42: 5 + 2 = 7, 3 + 4 = 7 → 77. 79 − 26: 9 − 6 = 3, 7 − 2 = 5 → 53.'),
    chon(2, 'Dấu nào điền vào chỗ chấm: 54 … 45', ['>', '<', '='], 0, {
      giai: '54 có 5 chục, 45 có 4 chục. 5 chục nhiều hơn nên 54 > 45.',
    }),
    xep(2, 'Sắp xếp các số theo thứ tự từ bé đến lớn.', ['6', '16', '60', '61'], {
      giai: '6 có một chữ số nên bé nhất; rồi 16; 60 và 61 cùng 6 chục, 60 bé hơn 61.',
    }),
    tren(2, 'Đoạn thẳng AB dài 6 cm, đoạn thẳng BC dài 3 cm. Đoạn thẳng AC dài mấy xăng-ti-mét?', 170,
      gop(doan(30, 50, 186, 50, 'A', 'B') + doan(186, 50, 264, 50, '', 'C') + chu(108, 78, '6 cm', { s: 15, a: 'middle', c: C.blue }) + chu(225, 78, '3 cm', { s: 15, a: 'middle', c: C.blue }) +
        `<path d="M30 92 V100 H264 V92" fill="none" stroke="${C.red}" stroke-width="2.5"/>`, dongO(147, 112, ['AC =', null, 'cm'])), [9],
      'AC gồm AB và BC: 6 cm + 3 cm = 9 cm.'),
    tren(2, 'Lan có 25 cái kẹo, Lan cho em 4 cái. Lan còn lại bao nhiêu cái kẹo?', 184,
      gop(anh('candy', 60, 10, 100) + chu(110, 124, '25 cái', { s: 15, a: 'middle' }) + anh('candy', 200, 30, 60) + chu(230, 124, 'cho em 4 cái', { s: 15, a: 'middle', c: C.red }),
        dongO(160, 134, ['Lan còn', null, 'cái kẹo'])), [21],
      'Cho đi thì làm phép trừ: 25 − 4 = 21 (cái kẹo).'),
    chon(2, 'Đồng hồ nào chỉ 3 giờ?', ['', '', '', ''], 1, {
      giai: '3 giờ: kim ngắn chỉ số 3 (bên phải), kim dài chỉ số 12.',
    }, [dh(9), dh(3), dh(12), dh(6)]),
    bangO(2, 'Điền số liền trước và số liền sau.', ['Số liền trước', 'Số', 'Số liền sau'], [[null, '50', null], [null, '99', null]], [49, 51, 98, 100], {
      giai: 'Liền trước bớt 1, liền sau thêm 1: 49, 50, 51 và 98, 99, 100.',
    }),
    tren(2, 'Điền số tròn chục còn thiếu vào ô dưới tia số.', 100, tiaO([30, 70]), [30, 70],
      'Đếm thêm 10: 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100.'),
    dungSai(2, '90 − 30 = 60', true, {
      hinh: { h: 120, ve: queTinh(9, 0, 16, 90) },
      giai: 'Đúng. 9 chục bớt 3 chục còn 6 chục, tức là 60.',
    }),
    tren(2, 'Hôm nay là thứ Sáu ngày 15. Điền ngày vào tờ lịch thứ Sáu tuần sau.', 132,
      gop(toLich(30, 8, 100, 'Thứ Sáu', 15, 'Hôm nay'), muiTen(138, 66, 182, 66), toO(190, 8, 100, 'Thứ Sáu', 'Tuần sau')), [22],
      'Tuần sau thêm 7 ngày: 15 thêm 7 là 22.'),

    /* ───── Chặng 3 · Thử thách ───── */
    tren(3, 'Điền số vào ô trống.', 114, dongO(160, 30, [null, '+ 23 = 68'], { s: 34, ow: 62, oh: 54 }), [45],
      'Số cần tìm là 68 − 23 = 45. Thử lại: 45 + 23 = 68.'),
    chon(3, 'Số lớn nhất có hai chữ số giống nhau là:', ['98', '88', '100', '99'], 3, {
      giai: '99 có hai chữ số 9 giống nhau và là số lớn nhất có hai chữ số.',
    }),
    tren(3, 'Một sợi dây dài 18 cm, cắt đi 5 cm. Sợi dây còn lại dài mấy xăng-ti-mét?', 140,
      gop(bangVe(20, 56, 270, C.red) + `<line x1="215" y1="46" x2="215" y2="80" stroke="${C.ink}" stroke-width="2" stroke-dasharray="5 4"/>` +
        `<path d="M20 44 V36 H290 V44" fill="none" stroke="${C.ink}" stroke-width="2"/>` + chu(155, 28, '18 cm', { s: 15, a: 'middle' }) + chu(252, 100, 'cắt 5 cm', { s: 14, a: 'middle', c: C.red }),
        dongO(117, 84, ['Còn', null, 'cm'])), [13],
      '18 cm − 5 cm = 13 cm.'),
    chonNhieu(3, 'Chọn các phép tính có kết quả bằng 50.', ['20 + 30', '70 − 20', '45 + 4', '60 − 10', '52 − 2'], [0, 1, 3, 4], {
      giai: '20 + 30 = 50, 70 − 20 = 50, 60 − 10 = 50, 52 − 2 = 50. Còn 45 + 4 = 49.',
    }),
    tren(3, 'Đồng hồ chỉ mấy giờ? Thêm 4 giờ nữa là mấy giờ?', 196,
      gop(dongHo(80, 72, 60, 7), dongO(80, 142, [null, 'giờ']), chu(178, 58, 'thêm 4 giờ', { s: 14, a: 'middle', c: C.blue }), muiTen(150, 72, 206, 72),
        chu(264, 52, 'Lúc đó', { s: 16, a: 'middle' }), dongO(264, 64, [null, 'giờ'])), [7, 11],
      'Đồng hồ chỉ 7 giờ. Đếm thêm 4 giờ: 8, 9, 10, 11 giờ.'),
    chon(3, 'Số liền sau của số lớn nhất có hai chữ số là:', ['98', '99', '100', '10'], 2, {
      giai: 'Số lớn nhất có hai chữ số là 99. Số liền sau của 99 là 100.',
    }),
    tren(3, 'Nhà Mai nuôi 34 con gà và 25 con vịt. Nhà Mai nuôi tất cả bao nhiêu con gà và vịt?', 204,
      gop(anh('hen', 30, 6, 110) + anh('duck', 180, 6, 110) + chu(85, 142, '34 con gà', { s: 15, a: 'middle' }) + chu(235, 142, '25 con vịt', { s: 15, a: 'middle' }),
        dongO(160, 152, ['Tất cả', null, 'con'])), [59],
      'Gộp lại thì cộng: 34 + 25 = 59 (con).'),
    tren(3, 'Trong hình có tất cả bao nhiêu hình vuông?', 150,
      gop(`<rect x="70" y="15" width="120" height="120" fill="${C.sky}" stroke="${C.ink}" stroke-width="3"/><line x1="130" y1="15" x2="130" y2="135" stroke="${C.ink}" stroke-width="3"/><line x1="70" y1="75" x2="190" y2="75" stroke="${C.ink}" stroke-width="3"/>`,
        oTrong(228, 44, 64, 52), chu(260, 118, 'hình vuông', { s: 14, a: 'middle', c: C.mute })), [5],
      'Có 4 hình vuông nhỏ và 1 hình vuông to bao ngoài: 4 + 1 = 5 hình vuông.'),
    chon(3, 'Hôm qua là thứ Bảy. Ngày mai là thứ mấy?', ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Sáu'], 1, {
      giai: 'Hôm qua là thứ Bảy thì hôm nay là Chủ nhật, ngày mai là thứ Hai.',
    }),
    dien(3, 'Số ___ cộng với 10 thì được số lớn nhất có hai chữ số.', [89], {
      giai: 'Số lớn nhất có hai chữ số là 99. 99 − 10 = 89, vậy 89 + 10 = 99.',
    }),
  ],
} satisfies Bai;
