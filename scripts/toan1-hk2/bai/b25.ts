import { chon, chonNhieu, dien, dienHinh, dungSai, ghep, xep, type Bai, type Chang, type Hinh } from '../kieu';
import { C, chu, o } from '../ve';
import { cacBang, dienDuoi, doBangVat, hangCay, luoiBang, luoiBangO, motBang, motBut, thap, type ODien } from './ve-do-dai';

/* Bài 25. Dài hơn, ngắn hơn (cả cao hơn, thấp hơn) — so sánh trực tiếp, đếm ô, đo bằng vật đơn vị. */

const dh = (chang: Chang, de: string, r: { hinh: Hinh; o: ODien[] }, giai: string) => dienHinh(chang, de, r.hinh, r.o, { giai });

/** Một hàng lưới `soO` ô có các băng [từ ô, đến ô, màu]; ngoặc ôm các ô [tu, den) và ô nét đứt ngay dưới ngoặc. */
function luoiNgoac(soO: number, bang: [number, number, string][], ngoac: [number, number], dap: number): { hinh: Hinh; o: ODien[] } {
  const c = 26;
  const x0 = Math.round((320 - soO * c) / 2);
  let ve = '';
  for (let k = 0; k < soO; k++) ve += `<rect x="${x0 + k * c}" y="10" width="${c}" height="${c}" fill="#fff" stroke="${C.line}"/>`;
  for (const [a, b, mau] of bang) ve += `<rect x="${x0 + a * c + 1}" y="16" width="${(b - a) * c - 2}" height="14" rx="5" fill="${mau}" stroke="${C.ink}" stroke-width="1.2"/>`;
  const xa = x0 + ngoac[0] * c, xb = x0 + ngoac[1] * c, cx = (xa + xb) / 2;
  ve += `<path d="M${xa + 2} 42 v6 H${xb - 2} v-6 M${cx} 48 v6" fill="none" stroke="${C.blue}" stroke-width="1.8"/>`;
  const k = { x: cx - 26, y: 58, w: 44, h: 40, dap };
  ve += o(k.x, k.y, k.w, k.h, '', 'trong') + chu(k.x + 50, k.y + 27, 'ô', { s: 17 });
  return { hinh: { h: 106, ve }, o: [k] };
}

export default {
  so: 25,
  ten: 'Bài 25: Dài hơn, ngắn hơn',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Bút chì nào dài hơn?', ['', ''], 1, {
      giai: 'Hai bút chì đặt thẳng đầu bên trái, bút B thò ra xa hơn nên dài hơn.',
    }, [motBut(150, C.sky), motBut(230, C.peach)]),
    chon(1, 'Băng giấy nào ngắn hơn?', ['Băng A', 'Băng B'], 0, {
      hinh: cacBang([{ dai: 140, ten: 'A', mau: C.red }, { dai: 220, ten: 'B', mau: C.sky }]),
      giai: 'Hai băng thẳng đầu bên trái, băng A kết thúc sớm hơn nên ngắn hơn.',
    }),
    chon(1, 'Bút chì nào dài nhất?', ['', '', ''], 2, {
      giai: 'Bút C thò ra xa nhất nên dài nhất.',
    }, [motBut(180, C.sun), motBut(120, C.sky), motBut(250, C.peach)]),
    chon(1, 'Sợi dây nào ngắn nhất?', ['', '', ''], 1, {
      giai: 'Sợi dây B kết thúc sớm nhất nên ngắn nhất.',
    }, [motBang(200, C.green), motBang(90, C.red), motBang(150, C.blue)]),
    chon(1, 'Cây nào cao hơn?', ['Cây A', 'Cây B'], 1, {
      hinh: hangCay([{ cao: 80, ten: 'A' }, { cao: 130, ten: 'B' }]),
      giai: 'Hai cây cùng đứng trên mặt đất, ngọn cây B lên cao hơn.',
    }),
    chon(1, 'Tháp nào thấp nhất?', ['Tháp A', 'Tháp B', 'Tháp C'], 1, {
      hinh: thap([{ n: 5, ten: 'A', mau: C.sky }, { n: 3, ten: 'B', mau: C.sun }, { n: 6, ten: 'C', mau: C.peach }]),
      giai: 'Tháp B chỉ có 3 khối, thấp nhất.',
    }),
    dungSai(1, 'Băng màu đỏ dài hơn băng màu xanh.', false, {
      hinh: cacBang([{ dai: 170, ten: '', mau: C.red }, { dai: 230, ten: '', mau: C.sky }]),
      giai: 'Sai. Băng xanh thò ra xa hơn nên băng xanh dài hơn, băng đỏ ngắn hơn.',
    }),
    chon(1, 'Bạn nào xếp được tháp cao nhất?', ['An', 'Bình', 'Chi'], 2, {
      hinh: thap([{ n: 4, ten: 'An', mau: C.sky }, { n: 6, ten: 'Bình', mau: C.sun }, { n: 7, ten: 'Chi', mau: C.peach }]),
      giai: 'Tháp của Chi có 7 khối, nhiều khối nhất nên cao nhất.',
    }),
    ghep(1, 'Kéo thẻ vào chỗ trống cho đúng với hình.', [{ nhan: 'Băng A _ băng B.', dung: 'dài hơn' }, { nhan: 'Băng B _ băng A.', dung: 'ngắn hơn' }], [], {
      hinh: cacBang([{ dai: 240, ten: 'A', mau: C.green }, { dai: 130, ten: 'B', mau: C.sun }]),
      giai: 'Băng A thò ra xa hơn: băng A dài hơn băng B, băng B ngắn hơn băng A.',
    }),
    xep(1, 'Xếp các bút chì từ ngắn đến dài.', ['bút xanh', 'bút vàng', 'bút đỏ'], {
      hinh: cacBang([{ dai: 200, ten: '', mau: C.sun, but: true }, { dai: 250, ten: '', mau: C.red, but: true }, { dai: 120, ten: '', mau: C.sky, but: true }]),
      giai: 'Bút xanh ngắn nhất, rồi đến bút vàng, bút đỏ dài nhất.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    chon(2, 'Băng giấy nào dài nhất?', ['Băng A', 'Băng B', 'Băng C', 'Băng D'], 2, {
      hinh: cacBang([{ dai: 180, ten: 'A', mau: C.red }, { dai: 200, ten: 'B', mau: C.sky }, { dai: 236, ten: 'C', mau: C.sun }, { dai: 214, ten: 'D', mau: C.green }]),
      giai: 'Các băng thẳng đầu bên trái, băng C thò ra xa nhất nên dài nhất.',
    }),
    chon(2, 'Hai băng giấy không thẳng đầu. Băng nào dài hơn?', ['Băng A', 'Băng B'], 1, {
      hinh: luoiBang([{ dai: 5, tu: 0, mau: C.red, ten: 'A' }, { dai: 6, tu: 3, mau: C.sky, ten: 'B' }], 10),
      giai: 'Đếm ô: băng A dài 5 ô, băng B dài 6 ô. Băng B dài hơn.',
    }),
    dh(2, 'Băng xanh (X) và băng đỏ (Đ) dài mấy ô? Điền vào ô cuối mỗi hàng.', luoiBangO([{ dai: 7, mau: C.sky, ten: 'X', dap: 7 }, { dai: 4, mau: C.red, ten: 'Đ', dap: 4 }], 9),
      'Đếm từng ô băng phủ lên: băng xanh 7 ô, băng đỏ 4 ô.'),
    chon(2, 'Băng xanh dài hơn băng đỏ mấy ô?', ['2 ô', '3 ô', '5 ô', '8 ô'], 1, {
      hinh: luoiBang([{ dai: 8, mau: C.sky, ten: 'X' }, { dai: 5, mau: C.red, ten: 'Đ' }], 9),
      giai: 'Băng xanh 8 ô, băng đỏ 5 ô: 8 − 5 = 3. Băng xanh dài hơn 3 ô.',
    }),
    chonNhieu(2, 'Chọn các bút chì dài hơn bút mẫu M.', ['A', 'B', 'C', 'D'], [1, 3], {
      hinh: cacBang([
        { dai: 170, ten: 'M', mau: C.mute, but: true },
        { dai: 140, ten: 'A', mau: C.sun, but: true },
        { dai: 220, ten: 'B', mau: C.sky, but: true },
        { dai: 110, ten: 'C', mau: C.peach, but: true },
        { dai: 250, ten: 'D', mau: C.green, but: true },
      ]),
      giai: 'Bút B và bút D thò ra xa hơn bút mẫu M nên dài hơn.',
    }),
    dungSai(2, 'Cây A cao hơn cây B, cây B cao hơn cây C. Vậy cây A cao nhất.', true, {
      giai: 'Đúng. A cao hơn B, mà B lại cao hơn C, nên A cao hơn cả hai.',
    }),
    chon(2, 'Tháp của An cao 6 khối, tháp của Bình cao 4 khối. Tháp của bạn nào thấp hơn?', ['An', 'Bình'], 1, {
      hinh: thap([{ n: 6, ten: 'An', mau: C.sky }, { n: 4, ten: 'Bình', mau: C.peach }]),
      giai: '4 khối ít hơn 6 khối, nên tháp của Bình thấp hơn.',
    }),
    ghep(2, 'Kéo thẻ cho đúng với hình.', [{ nhan: 'Cây A _ cây B.', dung: 'thấp hơn' }, { nhan: 'Cây B _ cây A.', dung: 'cao hơn' }], [], {
      hinh: hangCay([{ cao: 70, ten: 'A' }, { cao: 120, ten: 'B' }]),
      giai: 'Ngọn cây B cao hơn: cây A thấp hơn cây B, cây B cao hơn cây A.',
    }),
    dienDuoi(2, 'Bút chì dài bằng mấy cục tẩy?', doBangVat(6, 'eraser'), [['Bút chì dài bằng', 6, 'cục tẩy']],
      'Đếm số cục tẩy xếp liền nhau từ đầu đến cuối bút chì: 6 cục tẩy.', { cx: 192 }),
    chon(2, 'Băng nào dài bằng băng mẫu M?', ['Băng A', 'Băng B', 'Băng C'], 2, {
      hinh: luoiBang([{ dai: 5, mau: C.mute, ten: 'M' }, { dai: 4, tu: 1, mau: C.red, ten: 'A' }, { dai: 6, tu: 2, mau: C.sun, ten: 'B' }, { dai: 5, tu: 3, mau: C.sky, ten: 'C' }], 9),
      giai: 'Băng mẫu dài 5 ô. Băng A 4 ô, băng B 6 ô, băng C 5 ô. Băng C dài bằng băng mẫu.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    chon(3, 'An cao hơn Bình. Chi thấp hơn Bình. Bạn nào cao nhất?', ['Bình', 'Chi', 'An'], 2, {
      giai: 'An cao hơn Bình, Bình lại cao hơn Chi. Vậy An cao nhất.',
    }),
    chon(3, 'Dây đỏ dài hơn dây xanh. Dây vàng ngắn hơn dây xanh. Dây nào ngắn nhất?', ['Dây đỏ', 'Dây xanh', 'Dây vàng'], 2, {
      giai: 'Đỏ dài hơn xanh, xanh dài hơn vàng. Vậy dây vàng ngắn nhất.',
    }),
    dien(3, 'Băng A dài 5 ô. Băng B dài hơn băng A 2 ô. Băng B dài ___ ô.', [7], {
      giai: 'Dài hơn 2 ô thì thêm 2: 5 + 2 = 7 ô.',
    }),
    chon(3, 'Các băng không thẳng đầu. Băng nào dài nhất?', ['Băng A', 'Băng B', 'Băng C'], 2, {
      hinh: luoiBang([{ dai: 6, tu: 0, mau: C.red, ten: 'A' }, { dai: 5, tu: 4, mau: C.sun, ten: 'B' }, { dai: 7, tu: 1, mau: C.sky, ten: 'C' }], 10),
      giai: 'Đếm ô từng băng: A 6 ô, B 5 ô, C 7 ô. Băng C dài nhất (băng B nằm xa nhất nhưng không dài nhất).',
    }),
    xep(3, 'Xếp tháp từ cao đến thấp.', ['tháp C', 'tháp A', 'tháp D', 'tháp B'], {
      hinh: thap([{ n: 6, ten: 'A', mau: C.sky }, { n: 2, ten: 'B', mau: C.sun }, { n: 7, ten: 'C', mau: C.peach }, { n: 4, ten: 'D', mau: C.green }]),
      giai: 'Đếm khối: C 7, A 6, D 4, B 2.',
    }),
    dungSai(3, 'Hai băng giấy trong hình dài bằng nhau.', true, {
      hinh: luoiBang([{ dai: 6, tu: 0, mau: C.red, ten: 'A' }, { dai: 6, tu: 3, mau: C.sky, ten: 'B' }], 10),
      giai: 'Đúng. Băng A và băng B đều dài 6 ô, chỉ đặt lệch nhau.',
    }),
    chonNhieu(3, 'Chọn các băng dài hơn 4 ô.', ['Băng A', 'Băng B', 'Băng C', 'Băng D'], [1, 3], {
      hinh: luoiBang([{ dai: 3, mau: C.red, ten: 'A' }, { dai: 5, mau: C.sun, ten: 'B' }, { dai: 4, mau: C.sky, ten: 'C' }, { dai: 6, mau: C.green, ten: 'D' }], 8),
      giai: 'A 3 ô, B 5 ô, C 4 ô, D 6 ô. Dài hơn 4 ô là B và D (C dài bằng 4 ô).',
    }),
    dh(3, 'Con sâu bò dọc băng giấy dài 8 ô. Sâu đã bò được 5 ô (phần tô xanh). Sâu còn phải bò mấy ô nữa mới đến cuối băng?', luoiNgoac(8, [[0, 5, C.green]], [5, 8], 3),
      'Băng dài 8 ô, đã bò 5 ô: 8 − 5 = 3 ô.'),
    chon(3, 'Bút chì dài bằng 6 cục tẩy. Thước kẻ dài bằng 9 cục tẩy (cùng loại). Vật nào dài hơn?', ['Bút chì', 'Thước kẻ'], 1, {
      giai: 'Cùng đo bằng một loại cục tẩy: 9 cục nhiều hơn 6 cục, nên thước kẻ dài hơn.',
    }),
    dh(3, 'Nối băng đỏ dài 3 ô với băng xanh dài 4 ô thành một băng. Băng mới dài mấy ô?', luoiNgoac(8, [[0, 3, C.red], [3, 7, C.sky]], [0, 7], 7),
      'Nối tiếp nhau thì cộng lại: 3 + 4 = 7 ô.'),
  ],
} satisfies Bai;
