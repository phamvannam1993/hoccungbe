import { chon, chonNhieu, dien, dungSai, noi, xep, type Bai } from '../kieu';
import { anh, C, chu, doan, muiTen, thuoc } from '../ve';
import { chongThuoc, CM, doanTrenThuoc, doBangVat, luoiBang, soDo, trenThuoc } from './ve-do-dai';

/* Bài 26. Đơn vị đo độ dài — đo bằng ô, kẹp giấy, cục tẩy; xăng-ti-mét; đọc thước; tính với cm. */

const vat = (ten: string) => ({ w: 120, h: 100, ve: anh(ten, 10, 5, 100, 90) });

const datThuoc = (tu: number, dai: number) => trenThuoc(dai, { tu, soCm: 10, vat: 'but', mau: C.sky });

export default {
  so: 26,
  ten: 'Bài 26: Đơn vị đo độ dài',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    dien(1, 'Băng giấy dài ___ ô vuông.', [6], {
      hinh: luoiBang([{ dai: 6, mau: C.red }], 9),
      giai: 'Đếm số ô băng giấy phủ lên: 1, 2, 3, 4, 5, 6 ô.',
    }),
    dien(1, 'Bút chì dài bằng ___ cái kẹp giấy.', [4], {
      hinh: doBangVat(4, 'kep', C.peach),
      giai: 'Xếp kẹp giấy liền nhau từ đầu đến cuối bút chì: được 4 cái kẹp.',
    }),
    chon(1, 'Xăng-ti-mét viết tắt là:', ['xm', 'cm', 'm', 'c'], 1, {
      giai: 'Xăng-ti-mét là đơn vị đo độ dài, viết tắt là cm.',
    }),
    dien(1, 'Băng giấy dài ___ cm.', [5], {
      hinh: trenThuoc(5, { vat: 'bang', mau: C.red }),
      giai: 'Đầu băng ở vạch 0, cuối băng ở vạch 5: băng dài 5 cm.',
    }),
    dien(1, 'Bút chì dài ___ cm.', [8], {
      hinh: trenThuoc(8, { soCm: 10 }),
      giai: 'Đầu bút ở vạch 0, đầu kia ở vạch 8: bút chì dài 8 cm.',
    }),
    chon(1, 'Trên thước kẻ, 1 cm là khoảng cách từ vạch 0 đến vạch nào?', ['Vạch 1', 'Vạch 2', 'Vạch 10'], 0, {
      hinh: { h: 60, ve: thuoc(28, 10, 11, CM) },
      giai: 'Từ vạch 0 đến vạch 1 là 1 cm. Mỗi khoảng giữa hai số liền nhau là 1 cm.',
    }),
    dungSai(1, 'Băng giấy trong hình dài 3 cm.', true, {
      hinh: trenThuoc(3, { vat: 'bang', mau: C.green }),
      giai: 'Đúng. Băng bắt đầu ở vạch 0 và kết thúc ở vạch 3.',
    }),
    noi(1, 'Nối mỗi đồ vật với độ dài gần đúng trong thực tế.', [['Cục tẩy', '4 cm'], ['Bút chì', '17 cm'], ['Cặp sách', '35 cm']], {
      giai: 'Cục tẩy nhỏ nhất (khoảng 4 cm), bút chì dài khoảng 17 cm, cặp sách to nhất (khoảng 35 cm).',
    }, [vat('eraser'), vat('pencil'), vat('bag')]),
    chon(1, 'Muốn đo xem bút chì dài bao nhiêu xăng-ti-mét, em dùng:', ['cái cân', 'đồng hồ', 'thước kẻ có vạch cm'], 2, {
      giai: 'Đo độ dài bằng cm thì dùng thước kẻ có chia vạch xăng-ti-mét.',
    }),
    dien(1, '7 cm + 2 cm = ___ cm', [9], {
      giai: 'Cộng hai số đo như cộng số rồi viết thêm cm: 7 + 2 = 9, vậy 9 cm.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dien(2, 'Băng giấy không đặt từ vạch 0. Băng dài ___ cm.', [5], {
      hinh: trenThuoc(5, { tu: 2, vat: 'bang', mau: C.peach, soCm: 10 }),
      giai: 'Băng từ vạch 2 đến vạch 7. Đếm số khoảng 1 cm: 7 − 2 = 5 cm.',
    }),
    chon(2, 'Bút chì dài bao nhiêu xăng-ti-mét?', ['1 cm', '4 cm', '5 cm', '6 cm'], 1, {
      hinh: datThuoc(1, 4),
      giai: 'Đầu bút ở vạch 1, đầu kia ở vạch 5. Bút dài 5 − 1 = 4 cm, không phải 5 cm.',
    }),
    chon(2, 'Hình nào có một đầu bút chì đặt trùng vạch 0 của thước?', ['Hình A', 'Hình B'], 1, {
      hinh: chongThuoc([datThuoc(2, 6), datThuoc(0, 6)]),
      giai: 'Ở hình B, đầu bút trùng vạch 0 nên đọc ngay số ở đầu kia: bút dài 6 cm. Ở hình A, đầu bút ở vạch 2.',
    }),
    dien(2, '12 cm + 5 cm = ___ cm và 18 cm − 6 cm = ___ cm', [17, 12], {
      giai: '12 + 5 = 17, vậy 17 cm. 18 − 6 = 12, vậy 12 cm.',
    }),
    dungSai(2, '15 cm dài hơn 9 cm.', true, {
      giai: 'Đúng. 15 lớn hơn 9 nên 15 cm dài hơn 9 cm.',
    }),
    dien(2, 'Bút chì dài ___ cm. Băng giấy dài ___ cm. Bút chì dài hơn băng giấy ___ cm.', [7, 4, 3], {
      hinh: { h: 226, ve: trenThuoc(7, { soCm: 9 }).ve + `<g transform="translate(0 110)">${trenThuoc(4, { soCm: 9, vat: 'bang', mau: C.green }).ve}</g>` },
      giai: 'Bút chì 7 cm, băng giấy 4 cm: 7 − 4 = 3 cm.',
    }),
    chon(2, 'Chiếc lá dài 6 cm, chiếc lông chim dài 9 cm. Vật nào dài hơn?', ['Chiếc lá', 'Chiếc lông chim'], 1, {
      giai: '9 cm dài hơn 6 cm nên chiếc lông chim dài hơn.',
    }),
    xep(2, 'Xếp các số đo từ ngắn đến dài.', ['8 cm', '12 cm', '15 cm', '20 cm'], {
      giai: 'So sánh các số: 8 < 12 < 15 < 20.',
    }),
    dien(2, 'Cả đoạn dây dài 10 cm, gồm một đoạn 4 cm và một đoạn chưa biết. Đoạn chưa biết dài ___ cm.', [6], {
      hinh: soDo(4, '?', 10, [4, 6]),
      giai: 'Lấy cả đoạn trừ đi phần đã biết: 10 − 4 = 6 cm.',
    }),
    chon(2, 'Một chiếc bút chì mới dài khoảng bao nhiêu?', ['2 cm', '15 cm', '90 cm'], 1, {
      giai: '2 cm quá ngắn (chỉ bằng hạt lạc), 90 cm quá dài (gần bằng cái bàn). Bút chì dài khoảng 15 cm.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    chon(3, 'An và Bình cùng đo một cái bàn bằng gang tay. Gang tay của An dài hơn gang tay của Bình. Bạn nào đo được ít gang tay hơn?', ['An', 'Bình'], 0, {
      giai: 'Gang tay càng dài thì đo càng ít lần. Gang tay An dài hơn nên An đo được ít gang tay hơn.',
    }),
    dien(3, 'Băng xanh dài 9 cm. Băng đỏ ngắn hơn băng xanh 3 cm. Băng đỏ dài ___ cm.', [6], {
      giai: 'Ngắn hơn 3 cm thì bớt đi 3: 9 − 3 = 6 cm.',
    }),
    dien(3, 'Sợi dây dài 15 cm. Bé cắt đi 5 cm. Sợi dây còn lại dài ___ cm.', [10], {
      hinh: soDo(5, '?', 15, [5, 10]),
      giai: '15 − 5 = 10 cm.',
    }),
    dien(3, 'Đặt băng đỏ rồi nối tiếp băng xanh trên thước. Cả hai băng dài ___ cm.', [9], {
      hinh: doanTrenThuoc([[0, 6, C.red], [6, 9, C.sky]], 10),
      giai: 'Băng đỏ 6 cm, băng xanh 3 cm: 6 + 3 = 9 cm (đọc ngay vạch 9).',
    }),
    chonNhieu(3, 'Chọn các đồ vật dài hơn 10 cm.', ['cục tẩy 4 cm', 'thước kẻ 20 cm', 'kẹp tóc 6 cm', 'quyển truyện 18 cm'], [1, 3], {
      giai: '20 cm và 18 cm lớn hơn 10 cm. 4 cm và 6 cm ngắn hơn 10 cm.',
    }),
    dien(3, 'Đoạn thẳng AB dài 4 cm, đoạn BC dài 5 cm. Đoạn AC dài ___ cm.', [9], {
      hinh: { h: 90, ve: doan(40, 50, 40 + 4 * 26, 50, 'A', 'B') + doan(40 + 4 * 26, 50, 40 + 9 * 26, 50, '', 'C') + chu(40 + 2 * 26, 76, '4 cm', { s: 15, a: 'middle' }) + chu(40 + 6.5 * 26, 76, '5 cm', { s: 15, a: 'middle' }) },
      giai: 'AC gồm AB và BC: 4 + 5 = 9 cm.',
    }),
    chon(3, 'Băng giấy dài bao nhiêu xăng-ti-mét?', ['3 cm', '6 cm', '9 cm', '12 cm'], 1, {
      hinh: trenThuoc(6, { tu: 3, vat: 'bang', mau: C.green, soCm: 10 }),
      giai: 'Băng từ vạch 3 đến vạch 9: 9 − 3 = 6 cm.',
    }),
    dien(3, 'Bút chì dài 10 cm. Gọt mất 2 cm. Bút chì còn dài ___ cm.', [8], {
      giai: '10 − 2 = 8 cm.',
    }),
    chon(3, 'Dây A dài 8 cm. Dây B dài hơn dây A. Dây C ngắn hơn dây A. Dây nào ngắn nhất?', ['Dây A', 'Dây B', 'Dây C'], 2, {
      giai: 'B dài hơn A, A dài hơn C. Vậy dây C ngắn nhất.',
    }),
    dien(3, 'Con kiến bò dọc thước kẻ từ vạch 3 đến vạch 10. Kiến bò được ___ cm.', [7], {
      hinh: { h: 100, ve: thuoc(28, 50, 11, CM) + muiTen(28 + 3 * CM, 36, 28 + 10 * CM, 36, C.red) + `<circle cx="${28 + 3 * CM}" cy="36" r="5" fill="${C.red}"/>` },
      giai: 'Từ vạch 3 đến vạch 10: 10 − 3 = 7 cm.',
    }),
  ],
} satisfies Bai;
