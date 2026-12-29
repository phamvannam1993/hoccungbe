import { chon, chonNhieu, dien, dienHinh, dungSai, ghep, noiNgang, xep, type Bai, type Chang, type Hinh } from '../kieu';
import { anh, C, chu, muiTen, o } from '../ve';
import { chongThuoc, cotDo, dienDuoi, doanTrenThuoc, soDoO, trenThuoc, thuocCoO, type ODien } from './ve-do-dai';

/* Bài 27. Thực hành ước lượng và đo độ dài — đặt thước đúng, đọc số đo, ước lượng, giải toán có cm. */

const dh = (chang: Chang, de: string, r: { hinh: Hinh; o: ODien[] }, giai: string) => dienHinh(chang, de, r.hinh, r.o, { giai });

/** Ba cột đo cạnh thước dọc, ô "[ ] cm" ngay dưới tên mỗi cột (vị trí cột khớp cotDo). */
const COT = [{ cao: 6, ten: 'Xanh', mau: C.sky }, { cao: 8, ten: 'Đỏ', mau: C.red }, { cao: 8, ten: 'Vàng', mau: C.sun }];
const cotO = (() => {
  const g = cotDo(COT);
  const H = g.h ?? 160;
  const buoc = 250 / COT.length;
  const ds = COT.map((c, i) => ({ x: Math.round(64 + i * buoc + buoc / 2 - 24), y: H + 2, w: 40, h: 40, dap: c.cao }));
  return { hinh: { h: H + 48, ve: g.ve + ds.map((k) => o(k.x, k.y, k.w, k.h, '', 'trong') + chu(k.x + 45, k.y + 27, 'cm', { s: 15 })).join('') }, o: ds };
})();

/** Hai đoạn nối tiếp trên thước, ô số đo nằm ngay trên mỗi đoạn. */
const haiDoan = (() => {
  const x0 = 28, CMp = 24, len = 22;
  const doan2 = [[0, 4, 4], [4, 10, 6]];
  const ds = doan2.map(([a, b, d]) => ({ x: x0 + ((a + b) / 2) * CMp - 22, y: 4, w: 40, h: 40, dap: d }));
  const ngoac = doan2.map(([a, b]) => { const xa = x0 + a * CMp + 3, xb = x0 + b * CMp - 3, cx = x0 + ((a + b) / 2) * CMp; return `<path d="M${xa} 54 v-6 H${xb} v6 M${cx} 48 v-4" fill="none" stroke="${C.blue}" stroke-width="1.8"/>`; }).join('');
  return {
    hinh: { h: 116 + len, ve: ngoac + ds.map((k) => o(k.x, k.y, k.w, k.h, '', 'trong') + chu(k.x + 45, k.y + 27, 'cm', { s: 15 })).join('') + `<g transform="translate(0 ${len})">${doanTrenThuoc([[0, 4, C.red], [4, 10, C.sky]], 11).ve}</g>` },
    o: ds,
  };
})();

export default {
  so: 27,
  ten: 'Bài 27: Thực hành ước lượng và đo độ dài',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Hình nào đặt thước đúng: một đầu băng giấy trùng vạch 0?', ['Hình A', 'Hình B', 'Hình C'], 2, {
      hinh: chongThuoc([trenThuoc(5, { tu: 1, vat: 'bang', soCm: 9, mau: C.green }), trenThuoc(5, { tu: 3, vat: 'bang', soCm: 9, mau: C.green }), trenThuoc(5, { vat: 'bang', soCm: 9, mau: C.green })]),
      giai: 'Đặt thước sao cho một đầu băng giấy trùng vạch 0 thì đọc ngay được số đo. Chỉ hình C làm như vậy.',
    }),
    dh(1, 'Băng giấy dài bao nhiêu xăng-ti-mét? Điền vào ô.', thuocCoO(6, { vat: 'bang', mau: C.sky }),
      'Đầu băng ở vạch 0, cuối băng ở vạch 6: dài 6 cm.'),
    dh(1, 'Bút chì dài bao nhiêu xăng-ti-mét? Điền vào ô.', thuocCoO(9, { soCm: 10, mau: C.peach }),
      'Bút chì từ vạch 0 đến vạch 9: dài 9 cm.'),
    noiNgang(1, 'Nối mỗi đồ vật với độ dài gần đúng trong thực tế.', [
      [{ t: 'Bút sáp', anh: 'crayon' }, { t: '7 cm' }],
      [{ t: 'Quyển vở', anh: 'notebook' }, { t: '24 cm' }],
      [{ t: 'Ghế (cao)', anh: 'chair' }, { t: '50 cm' }],
    ], { giai: 'Bút sáp ngắn nhất (khoảng 7 cm), quyển vở khoảng 24 cm, cái ghế cao khoảng 50 cm.' }),
    chon(1, 'Quyển vở của em dài khoảng bao nhiêu?', ['5 cm', '25 cm', '100 cm'], 1, {
      giai: '5 cm chỉ bằng cục tẩy, 100 cm dài hơn cả cái bàn. Quyển vở dài khoảng 25 cm.',
    }),
    dienDuoi(1, 'Từ nhà Thỏ đến nhà Gấu có bao nhiêu ô vuông?',
      { h: 84, ve: anh('rabbit', 4, 22, 48) + anh('bear', 270, 22, 48) + Array.from({ length: 7 }, (_, k) => `<rect x="${58 + k * 30}" y="30" width="30" height="30" fill="#fff3bf" stroke="${C.ink}" stroke-width="1.6"/>`).join('') },
      [['Có', 7, 'ô vuông']], 'Đếm từng ô trên đường đi: 7 ô vuông.'),
    dungSai(1, 'Khi đo, đặt một đầu đồ vật trùng vạch 0 rồi đọc số ở đầu kia của đồ vật.', true, {
      giai: 'Đúng. Đó là cách đặt thước để đọc ngay được số đo.',
    }),
    dh(1, 'Sợi ruy băng dài bao nhiêu xăng-ti-mét? Điền vào ô.', thuocCoO(10, { vat: 'bang', mau: C.red, soCm: 11 }),
      'Ruy băng từ vạch 0 đến vạch 10: dài 10 cm.'),
    chon(1, 'Đồ vật nào dài khoảng 1 cm?', ['thước kẻ', 'hạt đậu', 'quyển sách'], 1, {
      giai: 'Hạt đậu rất nhỏ, dài khoảng 1 cm. Thước kẻ và quyển sách dài hơn nhiều.',
    }),
    ghep(1, 'Bút chì dài 12 cm, cục tẩy dài 4 cm. Kéo thẻ cho đúng.', [{ nhan: 'Bút chì _ cục tẩy.', dung: 'dài hơn' }, { nhan: 'Cục tẩy _ bút chì.', dung: 'ngắn hơn' }], [], {
      giai: '12 cm dài hơn 4 cm: bút chì dài hơn cục tẩy, cục tẩy ngắn hơn bút chì.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dh(2, 'Mỗi cột cao bao nhiêu xăng-ti-mét? Điền vào ô dưới mỗi cột.', cotO,
      'Nhìn đỉnh mỗi cột ngang vạch nào trên thước dọc: xanh 6 cm, đỏ 8 cm, vàng 8 cm.'),
    chon(2, 'Hai cột nào cao bằng nhau?', ['Xanh và Đỏ', 'Đỏ và Vàng', 'Xanh và Vàng'], 1, {
      hinh: cotDo([{ cao: 5, ten: 'Xanh', mau: C.sky }, { cao: 9, ten: 'Đỏ', mau: C.red }, { cao: 9, ten: 'Vàng', mau: C.sun }]),
      giai: 'Cột đỏ và cột vàng cùng cao 9 cm, cột xanh chỉ cao 5 cm.',
    }),
    dh(2, 'Nối đoạn 3 cm với đoạn 5 cm. Cả đoạn dài bao nhiêu xăng-ti-mét?', soDoO(3, 5, '?', [3, 5], 8),
      'Cả đoạn gồm hai phần: 3 + 5 = 8 cm.'),
    dh(2, 'Cả đoạn dài 9 cm, một phần dài 4 cm. Phần còn lại dài bao nhiêu xăng-ti-mét?', soDoO(4, '?', 9, [4, 5], 5),
      'Lấy cả đoạn trừ phần đã biết: 9 − 4 = 5 cm.'),
    dh(2, 'Bút chì không đặt từ vạch 0. Bút chì dài bao nhiêu xăng-ti-mét?', thuocCoO(6, { tu: 4, soCm: 11, mau: C.green }),
      'Bút từ vạch 4 đến vạch 10: 10 − 4 = 6 cm.'),
    chon(2, 'Lan đo bút chì: đầu bút ở vạch 1, đầu kia ở vạch 9. Bút chì dài:', ['8 cm', '9 cm', '10 cm'], 0, {
      giai: 'Không bắt đầu từ vạch 0 thì lấy số lớn trừ số bé: 9 − 1 = 8 cm.',
    }),
    dien(2, 'Cắt băng giấy dài 9 cm thành hai đoạn. Một đoạn dài 4 cm. Đoạn kia dài ___ cm.', [5], {
      giai: '9 − 4 = 5 cm.',
    }),
    chon(2, 'Băng giấy nào dài 5 cm?', ['Băng A', 'Băng B', 'Băng C'], 1, {
      hinh: chongThuoc([trenThuoc(3, { vat: 'bang', soCm: 8, mau: C.peach }), trenThuoc(5, { vat: 'bang', soCm: 8, mau: C.peach }), trenThuoc(7, { vat: 'bang', soCm: 8, mau: C.peach })]),
      giai: 'Băng A dài 3 cm, băng B dài 5 cm, băng C dài 7 cm.',
    }),
    xep(2, 'Rau cải dài 14 cm, củ hành dài 9 cm, bắp ngô dài 18 cm. Xếp từ ngắn đến dài.', ['củ hành', 'rau cải', 'bắp ngô'], {
      giai: '9 cm < 14 cm < 18 cm: củ hành, rau cải, bắp ngô.',
    }),
    dungSai(2, 'Băng giấy dài 7 cm ngắn hơn băng giấy dài 10 cm.', true, {
      giai: 'Đúng. 7 bé hơn 10 nên 7 cm ngắn hơn 10 cm.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dien(3, 'Bút chì dài 15 cm. Bút mực dài hơn bút chì 2 cm. Bút mực dài ___ cm.', [17], {
      giai: 'Dài hơn 2 cm thì thêm 2: 15 + 2 = 17 cm.',
    }),
    dien(3, 'Đoạn thẳng AB dài 6 cm. Đoạn thẳng CD ngắn hơn AB 2 cm. CD dài ___ cm.', [4], {
      giai: 'Ngắn hơn 2 cm thì bớt 2: 6 − 2 = 4 cm.',
    }),
    chon(3, 'Một gang tay của bé dài khoảng 10 cm. Mặt bàn dài 6 gang tay của bé. Mặt bàn dài khoảng:', ['6 cm', '16 cm', '60 cm'], 2, {
      giai: 'Đếm thêm 10 sáu lần: 10, 20, 30, 40, 50, 60. Mặt bàn dài khoảng 60 cm.',
    }),
    dienDuoi(3, 'Ốc sên bò 3 lần, mỗi lần được 3 cm. Ốc sên bò được tất cả bao nhiêu xăng-ti-mét?', {
        h: 92,
        ve: [0, 1, 2].map((i) => `<rect x="${30 + i * 86}" y="40" width="86" height="16" rx="4" fill="${[C.sky, C.sun, C.peach][i]}" stroke="${C.ink}" stroke-width="1.2"/>` + chu(73 + i * 86, 30, '3 cm', { s: 15, a: 'middle' })).join('') +
          `<path d="M30 64 v8 H288 v-8 M159 72 v16" fill="none" stroke="${C.blue}" stroke-width="1.8"/>`,
      }, [['Tất cả', 9, 'cm']], '3 + 3 + 3 = 9 cm.', { cx: 159 }),
    chonNhieu(3, 'Chọn các phép tính đúng.', ['5 cm + 4 cm = 9 cm', '10 cm − 3 cm = 7 cm', '6 cm + 2 cm = 9 cm', '12 cm − 2 cm = 10 cm'], [0, 1, 3], {
      giai: '6 cm + 2 cm = 8 cm chứ không phải 9 cm. Ba phép còn lại đúng.',
    }),
    dungSai(3, 'Nam nói: "Bút chì trong hình dài 8 cm".', false, {
      hinh: trenThuoc(6, { tu: 2, soCm: 10, mau: C.red }),
      giai: 'Sai. Bút từ vạch 2 đến vạch 8, nên dài 8 − 2 = 6 cm. Nam đọc nhầm số ở đầu bút.',
    }),
    dien(3, 'Sợi dây dài 20 cm. Bé cắt đi 10 cm, rồi cắt tiếp 5 cm. Sợi dây còn ___ cm.', [5], {
      giai: '20 − 10 = 10 cm, rồi 10 − 5 = 5 cm.',
    }),
    chon(3, 'Băng xanh dài 8 cm, băng đỏ dài 12 cm, băng vàng dài 10 cm. Băng nào không dài nhất cũng không ngắn nhất?', ['Băng xanh', 'Băng đỏ', 'Băng vàng'], 2, {
      giai: 'Xếp từ ngắn đến dài: 8 cm, 10 cm, 12 cm. Băng vàng (10 cm) ở giữa.',
    }),
    dienDuoi(3, 'Hai bạn đứng cách nhau 9 ô. Mỗi bạn bước 3 ô về phía bạn kia. Lúc đó hai bạn còn cách nhau mấy ô?', {
        h: 100,
        ve: anh('rabbit', 2, 40, 40) + anh('bear', 278, 40, 40) +
          Array.from({ length: 9 }, (_, k) => `<rect x="${43 + k * 26}" y="52" width="26" height="26" fill="${k < 3 ? C.sky : k > 5 ? C.peach : '#fff'}" stroke="${C.ink}" stroke-width="1.4"/>`).join('') +
          muiTen(46, 38, 43 + 3 * 26, 38, C.blue) + muiTen(43 + 9 * 26 - 3, 38, 43 + 6 * 26, 38, C.red) +
          chu(43 + 1.5 * 26, 28, '3 ô', { s: 14, a: 'middle', c: C.blue }) + chu(43 + 7.5 * 26, 28, '3 ô', { s: 14, a: 'middle', c: C.red }) +
          `<path d="M${43 + 3 * 26 + 2} 84 v6 H${43 + 6 * 26 - 2} v-6 M160 90 v10" fill="none" stroke="${C.blue}" stroke-width="1.8"/>`,
      }, [['Còn cách nhau', 3, 'ô']], 'Hai bạn bước tất cả 3 + 3 = 6 ô. Còn cách nhau 9 − 6 = 3 ô.', { cx: 160, s: 17 }),
    dh(3, 'Đoạn đỏ và đoạn xanh dài bao nhiêu xăng-ti-mét? Điền vào ô trên mỗi đoạn.', haiDoan,
      'Đoạn đỏ từ vạch 0 đến vạch 4: 4 cm. Đoạn xanh từ vạch 4 đến vạch 10: 10 − 4 = 6 cm.'),
  ],
} satisfies Bai;
