import { chon, chonNhieu, dien, dienHinh, dungSai, ghep, noiNgang, xep, type Bai } from '../kieu';
import { anh, bang, C, chu, doan, o, thuoc } from '../ve';
import { gopO, hangO, oTrenHinh, trenThuocO } from './_tren-hinh';
import { CM, cacBang, doanTrenThuoc, motBut, soDoO, thap, trenThuoc } from './ve-do-dai';

const but7 = trenThuocO(7, { mau: C.red });
const bang3 = trenThuocO(3, { vat: 'bang', mau: C.sun });
const noi2 = oTrenHinh(doanTrenThuoc([[0, 5, C.peach], [5, 9, C.green]], 10), 40, 40 + 9 * CM, 9);
const cm2 = gopO(hangO(8, ['6 cm + 3 cm =', { dap: 9 }, 'cm'], { s: 24 }), hangO(66, ['9 cm − 4 cm =', { dap: 5 }, 'cm'], { s: 24 }));
const so11 = soDoO(7, '?', 10, [7, 3], 3);

/* Bài 28. Luyện tập chung — ôn so sánh độ dài, đo bằng thước cm, tính và giải toán với cm. */

export default {
  so: 28,
  ten: 'Bài 28: Luyện tập chung',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    dienHinh(1, 'Bút sáp dài bao nhiêu xăng-ti-mét? Điền vào ô.', but7.hinh, but7.o, {
      giai: 'Bút sáp từ vạch 0 đến vạch 7: dài 7 cm.',
    }),
    dienHinh(1, 'Băng giấy dài bao nhiêu xăng-ti-mét? Điền vào ô.', bang3.hinh, bang3.o, {
      giai: 'Băng giấy từ vạch 0 đến vạch 3: dài 3 cm.',
    }),
    chon(1, 'Bút chì nào ngắn nhất?', ['', '', ''], 0, {
      giai: 'Bút A kết thúc sớm nhất nên ngắn nhất.',
    }, [motBut(110, C.green), motBut(240, C.sun), motBut(180, C.sky)]),
    chon(1, 'Tháp nào cao nhất?', ['Tháp A', 'Tháp B', 'Tháp C'], 0, {
      hinh: thap([{ n: 7, ten: 'A', mau: C.peach }, { n: 5, ten: 'B', mau: C.sky }, { n: 6, ten: 'C', mau: C.sun }]),
      giai: 'Tháp A có 7 khối, nhiều nhất nên cao nhất.',
    }),
    dienHinh(1, 'Băng giấy dài mấy ô vuông? Điền vào ô.', {
        h: 116,
        ve: Array.from({ length: 8 }, (_, k) => `<rect x="${24 + k * 34}" y="12" width="34" height="34" fill="#fff" stroke="${C.mute}" stroke-width="1.2"/>`).join('') +
          `<rect x="26" y="22" width="166" height="14" rx="6" fill="${C.green}" stroke="${C.ink}" stroke-width="1.2"/>` +
          `<path d="M26 54 v6 H192 v-6 M109 60 v6" fill="none" stroke="${C.blue}" stroke-width="1.8"/>` + o(81, 68, 56, 42, '', 'trong') + chu(143, 96, 'ô vuông', { s: 17 }),
      }, [{ x: 81, y: 68, w: 56, h: 42, dap: 5 }],
      { giai: 'Đếm các ô băng giấy phủ lên: 5 ô.' }),
    dungSai(1, 'Trên thước kẻ, từ vạch 0 đến vạch 1 dài 1 cm.', true, {
      giai: 'Đúng. Mỗi khoảng giữa hai vạch số liền nhau dài 1 cm.',
    }),
    dienHinh(1, 'Tính rồi điền vào ô.', { h: 120, ve: cm2.ve }, cm2.o, {
      giai: '6 + 3 = 9, vậy 9 cm. 9 − 4 = 5, vậy 5 cm.',
    }),
    chon(1, 'Số đo nào dài nhất?', ['9 cm', '19 cm', '90 cm', '91 cm'], 3, {
      giai: 'So sánh các số: 91 lớn nhất (9 chục 1 đơn vị), nên 91 cm dài nhất.',
    }),
    noiNgang(1, 'Mỗi chú ếch nhảy lên một chiếc lá. Nối phép tính với kết quả.', [
      [{ t: '4 cm + 5 cm', anh: 'frog' }, { t: '9 cm', anh: 'leaf' }],
      [{ t: '10 cm + 10 cm', anh: 'frog' }, { t: '20 cm', anh: 'leaf' }],
      [{ t: '15 cm − 5 cm', anh: 'frog' }, { t: '10 cm', anh: 'leaf' }],
    ], { giai: '4 + 5 = 9; 10 + 10 = 20; 15 − 5 = 10. Nhớ viết cm sau kết quả.' }),
    chon(1, 'Băng giấy dài bao nhiêu xăng-ti-mét?', ['1 cm', '5 cm', '6 cm', '7 cm'], 1, {
      hinh: trenThuoc(5, { tu: 1, vat: 'bang', mau: C.sky, soCm: 9 }),
      giai: 'Băng từ vạch 1 đến vạch 6: 6 − 1 = 5 cm.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dienHinh(2, 'Cả đoạn dài 10 cm, gồm đoạn 7 cm và một đoạn chưa biết. Điền độ dài đoạn chưa biết vào ô.', so11.hinh, so11.o, {
      giai: '10 − 7 = 3 cm.',
    }),
    dienHinh(2, 'Đoạn thẳng MN dài 8 cm, đoạn thẳng PQ dài 5 cm. MN dài hơn PQ bao nhiêu xăng-ti-mét? Điền vào ô.', {
        h: 136,
        ve: doan(30, 36, 30 + 8 * CM, 36, 'M', 'N') + `<line x1="${30 + 5 * CM}" y1="36" x2="${30 + 8 * CM}" y2="36" stroke="${C.red}" stroke-width="5"/>` +
          chu(30 + 2.5 * CM, 58, '8 cm', { s: 14, a: 'middle' }) + `<line x1="${30 + 5 * CM}" y1="40" x2="${30 + 5 * CM}" y2="112" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="3 3"/>` +
          doan(30, 112, 30 + 5 * CM, 112, 'P', 'Q') + chu(30 + 2.5 * CM, 130, '5 cm', { s: 14, a: 'middle' }) +
          o(162, 52, 52, 42, '', 'trong') + chu(220, 80, 'cm', { s: 16 }),
      }, [{ x: 162, y: 52, w: 52, h: 42, dap: 3 }],
      { giai: 'Phần đỏ là phần MN dài hơn PQ: 8 − 5 = 3 cm.' }),
    chon(2, 'Ba băng giấy đặt sát vạch 0 của thước. Băng giấy nào dài 6 cm?', ['Băng A', 'Băng B', 'Băng C'], 2, {
      hinh: {
        h: 150,
        ve: [[4, 'A', C.green], [8, 'B', C.sky], [6, 'C', C.peach]].map(([d, t, mau], i) => chu(34, 31 + i * 28, t, { s: 15, w: 800, a: 'middle' }) + bang(52, 18 + i * 28, Number(d) * CM, String(mau), 16)).join('') +
          `<line x1="52" y1="10" x2="52" y2="104" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="3 3"/>` +
          [4, 8, 6].map((d, i) => `<line x1="${52 + d * CM}" y1="${34 + i * 28}" x2="${52 + d * CM}" y2="104" stroke="${C.blue}" stroke-width="1.2" stroke-dasharray="3 3"/>`).join('') +
          thuoc(52, 104, 9, CM),
      },
      giai: 'Băng A dài 4 cm, băng B dài 8 cm, băng C dài 6 cm.',
    }),
    xep(2, 'Xếp các băng giấy từ dài đến ngắn.', ['băng B', 'băng D', 'băng A', 'băng C'], {
      hinh: cacBang([{ dai: 170, ten: 'A', mau: C.red }, { dai: 250, ten: 'B', mau: C.sky }, { dai: 100, ten: 'C', mau: C.sun }, { dai: 210, ten: 'D', mau: C.green }]),
      giai: 'B dài nhất, rồi đến D, A, C ngắn nhất.',
    }),
    dienHinh(2, 'Hai băng giấy đặt nối tiếp trên thước. Cả hai băng dài bao nhiêu xăng-ti-mét? Điền vào ô.', noi2.hinh, noi2.o, {
      giai: 'Băng thứ nhất 5 cm, băng thứ hai 4 cm: 5 + 4 = 9 cm.',
    }),
    chonNhieu(2, 'Chọn các số đo ngắn hơn 15 cm.', ['12 cm', '51 cm', '15 cm', '8 cm', '20 cm'], [0, 3], {
      giai: '12 và 8 bé hơn 15. Còn 15 cm bằng 15 cm, không ngắn hơn.',
    }),
    dungSai(2, 'Băng giấy đặt từ vạch 3 đến vạch 8 thì dài 8 cm.', false, {
      hinh: trenThuoc(5, { tu: 3, vat: 'bang', mau: C.red, soCm: 10 }),
      giai: 'Sai. Băng dài 8 − 3 = 5 cm.',
    }),
    dien(2, 'Thước kẻ dài 19 cm, bút chì dài 13 cm. Thước dài hơn bút chì ___ cm.', [6], {
      giai: '19 − 13 = 6 cm.',
    }),
    chon(2, 'Tháp của bạn nào cao nhất?', ['Hoa', 'Minh', 'Lan'], 1, {
      hinh: thap([{ n: 6, ten: 'Hoa', mau: C.sky }, { n: 8, ten: 'Minh', mau: C.sun }, { n: 7, ten: 'Lan', mau: C.peach }]),
      giai: 'Tháp của Minh có 8 khối, cao nhất.',
    }),
    ghep(2, 'Băng A dài 9 cm, băng B dài 6 cm. Kéo thẻ cho đúng.', [{ nhan: 'Băng A _ băng B.', dung: 'dài hơn' }, { nhan: 'Băng B _ băng A.', dung: 'ngắn hơn' }], [], {
      giai: '9 cm dài hơn 6 cm.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dien(3, 'Dây xanh dài 14 cm. Dây đỏ dài hơn dây xanh 5 cm. Dây đỏ dài ___ cm.', [19], {
      giai: '14 + 5 = 19 cm.',
    }),
    dienHinh(3, 'Đoạn thẳng AC dài 10 cm, gồm đoạn AB và đoạn BC. AB dài 6 cm. Điền độ dài đoạn BC vào ô.', {
        h: 150,
        ve: doan(40, 36, 40 + 6 * CM, 36, 'A', 'B') + doan(40 + 6 * CM, 36, 40 + 10 * CM, 36, '', 'C') + chu(40 + 3 * CM, 62, '6 cm', { s: 15, a: 'middle' }) +
          o(40 + 8 * CM - 34, 46, 50, 40, '', 'trong') + chu(40 + 8 * CM + 20, 73, 'cm', { s: 15 }) +
          `<path d="M40 100 v8 H${40 + 10 * CM} v-8 M${40 + 5 * CM} 108 v8" fill="none" stroke="${C.ink}" stroke-width="1.8"/>` + chu(40 + 5 * CM, 138, '10 cm', { s: 16, a: 'middle' }),
      }, [{ x: 40 + 8 * CM - 34, y: 46, w: 50, h: 40, dap: 4 }],
      { giai: '10 − 6 = 4 cm.' }),
    chon(3, 'Hà cao hơn Mai. Mai cao hơn Lan. Bạn nào thấp nhất?', ['Hà', 'Mai', 'Lan'], 2, {
      giai: 'Hà cao hơn Mai, Mai cao hơn Lan. Vậy Lan thấp nhất.',
    }),
    dien(3, 'Con cào cào nhảy 3 lần, mỗi lần 3 cm. Cào cào nhảy được tất cả ___ cm.', [9], {
      giai: '3 + 3 + 3 = 9 cm.',
    }),
    chonNhieu(3, 'Có 3 băng giấy dài 2 cm, 4 cm, 5 cm. Nối 2 băng khác nhau thành một băng. Băng mới có thể dài bao nhiêu? Chọn tất cả.', ['6 cm', '7 cm', '8 cm', '9 cm', '10 cm'], [0, 1, 3], {
      giai: '2 + 4 = 6, 2 + 5 = 7, 4 + 5 = 9. Không ghép được 8 cm hay 10 cm (chỉ có một băng 4 cm, một băng 5 cm).',
    }),
    chon(3, 'Bút chì dài bao nhiêu xăng-ti-mét?', ['2 cm', '7 cm', '9 cm', '11 cm'], 1, {
      hinh: trenThuoc(7, { tu: 2, mau: C.green, soCm: 10 }),
      giai: 'Bút từ vạch 2 đến vạch 9: 9 − 2 = 7 cm.',
    }),
    dien(3, 'Thước kẻ dài 30 cm. Bút chì ngắn hơn thước kẻ 10 cm. Bút chì dài ___ cm.', [20], {
      giai: '30 − 10 = 20 cm.',
    }),
    dienHinh(3, 'Từ nhà đến gốc cây có 12 bước chân. Từ gốc cây đến cổng có 6 bước chân. Đi từ nhà qua gốc cây ra cổng hết bao nhiêu bước chân? Điền vào ô.', {
      h: 162, ve: `<path d="M20 102 v8 H300 v-8 M160 110 v6" fill="none" stroke="${C.blue}" stroke-width="1.8"/>` + o(84, 118, 56, 40, '', 'trong') + chu(146, 145, 'bước chân', { s: 16 }) + anh('tree', 166, 6, 44) + `<rect x="20" y="56" width="168" height="14" rx="4" fill="${C.sky}" stroke="${C.ink}" stroke-width="1.2"/><rect x="188" y="56" width="112" height="14" rx="4" fill="${C.peach}" stroke="${C.ink}" stroke-width="1.2"/>` + chu(104, 90, '12 bước chân', { s: 14, a: 'middle' }) + chu(244, 90, '6 bước chân', { s: 14, a: 'middle' }) + chu(20, 46, 'Nhà', { s: 14 }) + chu(300, 46, 'Cổng', { s: 14, a: 'end' }) },
      [{ x: 84, y: 118, w: 56, h: 40, dap: 18 }],
      { giai: '12 + 6 = 18 bước chân.' }),
    chon(3, 'Bút chì dài bằng 8 cục tẩy. Nếu đo bằng kẹp giấy (kẹp giấy ngắn hơn cục tẩy) thì bút chì dài:', ['ít hơn 8 kẹp giấy', 'đúng 8 kẹp giấy', 'nhiều hơn 8 kẹp giấy'], 2, {
      giai: 'Vật dùng để đo càng ngắn thì phải xếp càng nhiều cái. Nên cần nhiều hơn 8 kẹp giấy.',
    }),
    dien(3, 'Băng xanh dài 4 chục xăng-ti-mét, tức là ___ cm. Băng đỏ dài hơn băng xanh 5 cm, tức là ___ cm.', [40, 45], {
      giai: '4 chục là 40, vậy 40 cm. Dài hơn 5 cm: 40 + 5 = 45 cm.',
    }),
  ],
} satisfies Bai;
