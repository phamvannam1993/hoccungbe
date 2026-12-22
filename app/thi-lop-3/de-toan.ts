// Toán lớp 3 — 5 đề giữa kì 1 chép từ "ĐỀ KIỂM TRA GIỮA KÌ I LỚP 3_KNTT_Đề.pdf" (Kết nối tri thức).
// Hình vẽ cắt từ PDF (public/thi-lop-3), đã xoá chữ chìm. Phép tính tự tính bằng ev(); số hình / góc vuông đếm tay.
// 20 đề cuối học kì 1 tự soạn ở de-toan-hk1.ts (dùng lại ev()).

import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';

const I = (n: string) => `/thi-lop-3/${n}`;

/** Tính biểu thức lớp 3: + − × : và ngoặc; chia phải hết. */
export function ev(expr: string): number {
  const js = expr.replace(/×|x(?=\s*\d)/g, '*').replace(/:/g, '/').replace(/−|–/g, '-');
  if (!/^[\d\s+\-*/()]+$/.test(js)) throw new Error(`Biểu thức lạ: ${expr}`);
  const v = Function(`"use strict";return (${js})`)() as number;
  if (!Number.isInteger(v) || v < 0) throw new Error(`Kết quả không phải số tự nhiên: ${expr} = ${v}`);
  return v;
}
const dep = (s: string) => s.replace(/ - /g, ' − ').replace(/ \* /g, ' × ');

/** Tìm số ở "x" (0…2000) để đẳng thức đúng; hỗ trợ "(dư r)". */
function giai(eq: string): number {
  const du = /\(dư (\d+)\)/.exec(eq);
  const e = eq.replace(/\(dư \d+\)/, '').trim();
  const [l, r] = e.split('=');
  for (let x = 0; x <= 2000; x++) {
    const thay = (s: string) => s.replace(/\b[xya]\b/g, String(x));
    try {
      if (du) {
        // a : b = q (dư r) → kiểm a = b × q + r, r < b
        const m = /^\s*(.+?)\s*:\s*(.+?)\s*$/.exec(thay(l))!;
        const a = ev(m[1]);
        const b = ev(m[2]);
        const q = ev(thay(r));
        if (b > 0 && a === b * q + Number(du[1]) && Number(du[1]) < b) return x;
      } else if (ev(thay(l)) === ev(thay(r))) return x;
    } catch {
      /* chia không hết / âm → thử tiếp */
    }
  }
  throw new Error(`Không giải được: ${eq}`);
}
const timX = (eq: string, bien = 'x') => `${dep(eq)}   →   ${bien} = [[N:${giai(eq)}]]`;
const tinh = (e: string) => `${dep(e)} = [[n:${ev(e)}]]`;
/** Đặt tính: + − × theo cột; chia ghi thương (và số dư nếu có). */
const datTinh = (...es: string[]): RawBlock[] => {
  const cot = es.filter((e) => !e.includes(':'));
  const chia = es.filter((e) => e.includes(':'));
  const out: RawBlock[] = [];
  if (cot.length) out.push({ t: 'cols', items: cot.map((e) => `${e.replace('-', '−')} = ${ev(e.replace('×', '*'))}`) });
  if (chia.length)
    out.push({
      t: 'lines',
      cols: 2,
      items: chia.map((e) => {
        const [a, b] = e.split(':').map((x) => Number(x.trim()));
        const q = Math.floor(a / b);
        const r = a % b;
        return `${a} : ${b} = [[n:${q}]]${r ? ` (dư [[n:${r}]])` : ''}`;
      }),
    });
  return out;
};

const mc = (q: string, opts: string[], ans: string): RawBlock => ({ t: 'mc', q, opts, ans, cols: opts.some((o) => o.length > 24) ? 1 : opts.some((o) => o.length > 12) ? 2 : Math.min(opts.length, 4) });
const ln = (items: string[], cols = 1): RawBlock => ({ t: 'lines', cols, items });
const img = (src: string, w = 260): RawBlock => ({ t: 'img', src: I(src), w });
const hinh = (src: string, w: number, blocks: RawBlock[]): RawBlock => ({ t: 'row', widths: ['3fr', '2fr'], cols: [blocks, [img(src, w)]] });
const viet = (dong = 2): RawBlock => ({ t: 'viet', dong });
const loiVan = (dapSo: string[]): RawBlock[] => [viet(2), ln(dapSo)];
const B = (title: string, blocks: RawBlock[], diem?: number): RawBai => ({ title, diem, blocks });
/** Viết phép tính vào 3 ô: a × b = c (hai thừa số đổi chỗ vẫn đúng). */
const oPhepTinh = (a: number, b: number, op: '×' | '+', donVi: string) => `[[N:${a}|${b}]] ${op} [[N:${b}|${a}]] = [[N:${op === '×' ? a * b : a + b}]] (${donVi})`;

const gk = (n: number, desc: string, tn: RawBai[], tl: RawBai[]): RawPhieu => ({
  slug: `toan-lop-3-giua-ki-1-de-${n}`,
  title: `Đề kiểm tra giữa kì 1 – Toán lớp 3 – Đề ${n}`,
  description: desc,
  mon: 'toan',
  kieu: 'giua-ki',
  head: ['ĐỀ KIỂM TRA GIỮA KÌ I (Sách kết nối tri thức)', `ĐỀ SỐ ${n}`, ' 3'],
  thoiGian: 40,
  phan: { 0: 'Phần I. Trắc nghiệm (3 điểm)', [tn.length]: 'Phần II. Tự luận (7 điểm)' },
  bai: [...tn.map((b) => ({ ...b, diem: b.diem ?? 0.5 })), ...tl],
});
const T = (q: string, opts: string[], ans: string, anh?: [string, number], diem?: number) => B(q, [anh ? hinh(anh[0], anh[1], [mc('', opts, ans)]) : mc('', opts, ans)], diem);
const bang = (...items: string[]) => B('Bài 1. Tính', [ln(items.map(tinh), 4)]);

/* ───────────── 5 đề giữa kì I ───────────── */

export const DE_GK3: RawPhieu[] = [
  gk(1, 'Bảng nhân chia, số bị trừ, dãy số, trung điểm, đường kính, đặt tính, tìm số, một phần mấy, bài toán.', [
    T('Câu 1. Tích của 6 và 4 là:', ['24', '10', '20', '28'], '24'),
    T('Câu 2. Biết hiệu là 245, số trừ là 162, số bị trừ là:', ['83', '307', '407', '183'], '407'),
    T('Câu 3. Cho dãy số: 3, 6, 9, 12, ..., ..., ..., ..., 27, 30. Các số thích hợp điền vào chỗ chấm lần lượt là:', ['13, 14, 15, 16', '23, 24, 25, 26', '14, 16, 18, 20', '15, 18, 21, 24'], '15, 18, 21, 24'),
    T('Câu 4. Nhà của Sâu, Kiến và Ốc Sên nằm trên ba điểm A, B, C. Đoạn thẳng AC dài 16 cm và B là trung điểm của đoạn thẳng AC. Vậy khoảng cách từ nhà Kiến (B) đến nhà Sâu (A) là:', ['6 cm', '7 cm', '8 cm', '9 cm'], '8 cm', ['gk-1-0', 300]),
    T('Câu 5. Số?   ? × 9 = 76 + 24 − 19', ['6', '7', '8', '9'], '9'),
    T('Câu 6. Bố An xây một cái bể cá hình chữ nhật và trồng hoa súng trong đó. Mỗi lá súng có dạng hình tròn đường kính 3 dm. Vậy chiều dài của bể cá khoảng:', ['8 × 3 = 24 (dm)', '3 × 8 = 24 (dm)', '4 × 3 = 12 (dm)', '3 × 4 = 12 (dm)'], '3 × 8 = 24 (dm)', ['gk-2-4', 280]),
  ], [
    bang('7 * 8', '8 * 6', '72 : 8', '36 : 6', '3 * 9', '9 * 4', '42 : 7', '63 : 9'),
    B('Bài 2. Đặt tính rồi tính', datTinh('727 + 29', '431 - 180')),
    B('Bài 3. Số?', [ln([timX('6 × x = 54'), timX('x + 169 = 582'), timX('27 : x = 9'), timX('605 - x = 461')], 2)]),
    B('Bài 4. Viết phép tính thích hợp. Hình tròn tâm O có đường kính bằng 7 dm. Độ dài của đường gấp khúc ABDC là:', [hinh('gk-3-5', 200, [ln([oPhepTinh(7, 3, '×', 'dm')])])]),
    B('Bài 5. Số?', [hinh('gk-3-7', 260, [ln(['1/2 số con bọ cánh cam là [[n:10]] con', '1/5 số con bọ cánh cam là [[n:4]] con'])])]),
    B('Bài 6. Gia đình An có 8 người. Sau mỗi bữa cơm, mỗi thành viên ăn 3 miếng cam. a) Sau mỗi bữa cơm, gia đình An ăn hết bao nhiêu miếng cam? b) An lấy 6 quả cam và cắt thành các miếng nhỏ. Để đủ số miếng cam cho cả gia đình, An nên cắt mỗi quả cam thành mấy miếng?', loiVan(['a) Đáp số: [[n:24]] miếng cam', 'b) Đáp số: [[n:4]] miếng'])),
  ]),
  gk(2, 'Cấu tạo số, sơ đồ cộng trừ, tâm – bán kính – đường kính, góc vuông, khối hộp, tìm x, điểm thẳng hàng, trung điểm.', [
    T('Câu 1. Chọn đáp án đúng trong các câu sau:', ['457 = 700 + 50 + 4', '230 = 200 + 3 + 0', '801 = 800 + 10 + 1', '502 = 500 + 2'], '502 = 500 + 2'),
    T('Câu 2. Số cần điền trong hình tam giác là:  403 —(+280)→ ○ —(−416)→ △', ['267', '312', '197', '319'], '267'),
    T('Câu 3. Biết số trừ là 175, hiệu là 289. Số bị trừ là:', ['124', '464', '372', '117'], '464'),
    T('Câu 4. Tâm, bán kính, đường kính của hình tròn dưới đây lần lượt là:', ['C, CD, AB', 'A, BD, CD', 'B, CD, AC', 'A, AB, CD'], 'A, AB, CD', ['gk-4-9', 200]),
    B('Câu 5. Hình nào dưới đây nhiều góc vuông nhất?', [{ t: 'row', cols: [[img('gk-4-10', 110)], [img('gk-4-11', 110)], [img('gk-4-12', 110)], [img('gk-4-13', 130)]] }, mc('', ['Hình B', 'Hình D', 'Hình A', 'Hình C'], 'Hình D')]),
    T('Câu 6. Bạn Lan làm hộp quà có dạng khối hộp chữ nhật. Bạn dùng các nan tre làm cạnh và mỗi mặt dán một tờ giấy màu khác nhau. Làm 1 hộp quà như thế thì cần bao nhiêu nan tre và bao nhiêu tờ giấy màu?', ['27 nan tre, 15 tờ giấy màu', '12 nan tre, 6 tờ giấy màu', '36 nan tre, 18 tờ giấy màu', '36 nan tre, 15 tờ giấy màu'], '12 nan tre, 6 tờ giấy màu'),
  ], [
    B('Bài 1. Đặt tính rồi tính', datTinh('521 + 199', '534 - 218')),
    B('Bài 2. Tìm x, biết:', [ln([timX('x + 274 = 851'), timX('312 - x = 188'), timX('x × 8 + 3 = 75'), timX('54 : x = 9')], 2)]),
    B('Bài 3. Quan sát hình và cho biết:', [hinh('gk-5-14', 240, [ln(['a) Kể tên các bộ ba điểm thẳng hàng: ……', 'b) Điểm D ở giữa những điểm nào? ……', 'c) Điểm B là trung điểm của đoạn thẳng [[w:AC|CA]].'])])]),
    B('Bài 4. Mẹ mua 20 quả táo. Mẹ chia cho Linh 1/4 số táo đó. Hỏi Linh có bao nhiêu quả táo?', loiVan(['Đáp số: [[n:5]] quả táo'])),
    B('Bài 5. Tìm số bị trừ biết 1/6 tổng của hiệu và số trừ bằng 8.', [ln(['Số bị trừ là: [[n:48]]'])]),
  ]),
  gk(3, 'Thương, thừa số, một phần mấy, dãy số, bán kính, đặt tính, tìm số, đường gấp khúc, bài toán uống thuốc.', [
    T('Câu 1. Thương của 64 và 8 là:', ['58', '72', '8', '7'], '8'),
    T('Câu 2. Biết thừa số thứ nhất là 6, tích là 42, thừa số thứ hai là:', ['7', '8', '6', '9'], '7'),
    B('Câu 3. Hình được tô màu 1/5 hình là:', [{ t: 'row', cols: [[img('gk-6-17', 140)], [img('gk-6-16', 130)], [img('gk-6-18', 140)], [img('gk-6-15', 130)]] }, mc('', ['A', 'B', 'C', 'D'], 'D')]),
    T('Câu 4. Cho dãy số: 60, 54, 48, 42, ..., ..., ..., ..., 12, 6. Các số thích hợp điền vào chỗ chấm lần lượt là:', ['40, 35, 30, 25', '36, 30, 24, 18', '35, 28, 21, 14', '34, 36, 18, 14'], '36, 30, 24, 18'),
    T('Câu 5. Hình vuông có cạnh dài 12 cm. Độ dài bán kính của hình tròn là:', ['8 cm', '7 cm', '6 cm', '5 cm'], '6 cm', ['gk-6-19', 160]),
    T('Câu 6. Nam đếm được có 9 viên gạch men xếp theo chiều rộng của lớp học, mỗi viên gạch men có dạng hình vuông cạnh dài 6 dm. Vậy chiều rộng của lớp học Nam là:', ['9 × 6 = 54 (dm)', '6 + 9 = 15 (dm)', '6 × 9 = 54 (dm)', '6 × 6 = 36 (dm)'], '6 × 9 = 54 (dm)', ['gk-7-20', 240]),
  ], [
    bang('4 * 9', '7 * 3', '56 : 8', '16 : 4', '6 * 8', '8 * 4', '27 : 3', '49 : 7'),
    B('Bài 2. Đặt tính rồi tính', datTinh('128 + 594', '850 - 626')),
    B('Bài 3. Số?', [ln([timX('4 × x = 36'), timX('x - 158 = 670'), timX('24 : x = 3'), timX('582 - x = 267')], 2)]),
    B('Bài 4. Viết phép tính thích hợp. ABEG và BCDE là hai hình vuông có cạnh dài 8 cm. Độ dài của đường gấp khúc ABEDC là:', [hinh('gk-7-21', 220, [ln([oPhepTinh(8, 4, '×', 'cm')])])]),
    B('Bài 5. Số?', [hinh('gk-8-24', 260, [ln(['1/3 số bông hoa là [[n:8]] bông hoa', '1/8 số bông hoa là [[n:3]] bông hoa'])])]),
    B('Bài 6. Hộp thuốc bổ mắt có 40 viên. Bác sĩ dặn Hoa: “mỗi ngày uống 2 lần, mỗi lần uống 4 viên thuốc”. a) Mỗi ngày Hoa cần uống bao nhiêu viên thuốc? b) Sau khi uống hết thuốc mẹ đưa Hoa đi khám lại. Hỏi mẹ sẽ đưa Hoa đi khám lại sau bao nhiêu ngày?', loiVan(['a) Đáp số: [[n:8]] viên thuốc', 'b) Đáp số: [[n:5]] ngày'])),
  ]),
  gk(4, 'Nhân có đơn vị lít, góc vuông, dãy số, hộp lập phương, tính nhẩm, nối phép tính bằng nhau, một phần mấy.', [
    T('Câu 1. Kết quả của phép tính 9 l × 6 là:', ['54', '54 l', '15 l', '45 l'], '54 l'),
    T('Câu 2. Biết hiệu là 78, số trừ là 419, số bị trừ là:', ['487', '441', '341', '497'], '497'),
    B('Câu 3. Hình nào có nhiều góc vuông nhất:', [{ t: 'row', widths: ['3fr', '2fr'], cols: [[img('gk-9-25', 280)], [img('gk-9-26', 160)]] }, mc('', ['A', 'B', 'C', 'D'], 'D')]),
    T('Câu 4. Cho dãy số: 8, 16, 24, 32, ..., ..., ..., ..., 72, 80. Các số thích hợp điền vào chỗ chấm lần lượt là:', ['36, 40, 44, 48', '34, 36, 38, 40', '40, 48, 56, 64', '36, 45, 54, 63'], '40, 48, 56, 64'),
    T('Câu 5. Số?   ? × 8 = 180 − 145 − 35', ['0', '80', '72', '56'], '0'),
    T('Câu 6. Hạnh muốn biếu ông bà 2 cặp bánh chưng và cần một chiếc hộp dạng khối lập phương để đựng vừa khít. Mỗi chiếc bánh chưng dày 6 cm. Hạnh nên mua chiếc hộp cạnh dài bao nhiêu xăng-ti-mét?', ['12 cm', '16 cm', '24 cm', '28 cm'], '24 cm', ['gk-10-32', 200]),
  ], [
    bang('4 * 3', '4 * 7', '45 : 9', '64 : 8', '6 * 2', '8 * 9', '21 : 7', '24 : 4'),
    B('Bài 2. Đặt tính rồi tính', datTinh('145 + 538', '928 - 476')),
    B('Bài 3. Số?', [ln([timX('9 × x = 81'), timX('x + 52 = 725'), timX('x : 6 = 7'), timX('587 - x = 329')], 2)]),
    B('Bài 4. Nối các phép tính có kết quả bằng nhau với nhau:', [{ t: 'match', top: ['3 × 8', '72 : 9', '45 : 9', '0 : 3'].map((text) => ({ text })), bottom: ['4 × 2', '35 : 7', '4 × 6', '9 × 0'].map((text) => ({ text })), pairs: [2, 0, 1, 3], topShape: 'box', bottomShape: 'box' }]),
    B('Bài 5. Viết phép tính thích hợp. Độ dài của đường gấp khúc ABCDE là:', [hinh('gk-11-41', 240, [ln([oPhepTinh(6, 4, '×', 'm')])])]),
    B('Bài 6. Số?', [hinh('gk-11-43', 280, [ln(['1/3 số bông hoa là [[n:4]] bông hoa', '1/6 số bông hoa là [[n:2]] bông hoa'])])]),
    B('Bài 7. Mỗi bạn học sinh Giỏi được tặng thưởng 8 quyển vở. Trên bàn cô giáo có 80 quyển vở. Hỏi lớp 3A có bao nhiêu học sinh Giỏi?', loiVan(['Đáp số: [[n:10]] học sinh'])),
  ]),
  gk(5, 'Tích, số bị chia, so sánh kết quả, bán kính – cạnh hình vuông, khoảng cách, cạnh hình lập phương, xem đồng hồ.', [
    T('Câu 1. Tích của 6 và 8 là:', ['42', '48', '54', '63'], '48'),
    T('Câu 2. Biết thương là 7, số chia là 4, số bị chia là:', ['24', '21', '11', '28'], '28'),
    T('Câu 3. Trong các phép tính sau, phép tính nào có kết quả lớn nhất?', ['29 + 37', '9 × 10', '755 − 685', '7 × 8'], '9 × 10'),
    T('Câu 4. Bán kính của hình tròn là 9 dm. Độ dài cạnh của hình vuông là:', ['9 dm', '12 dm', '18 dm', '27 dm'], '18 dm', ['gk-12-44', 220]),
    T('Câu 5. Số?   8 × 8 = 108 + 46 − ?', ['90', '80', '70', '60'], '90'),
    T('Câu 6. Các ngôi nhà trong khu phố được xây sát nhau, mỗi ngôi nhà rộng 4 m. Nhà Hà cách nhà An 9 ngôi nhà. Vậy khoảng cách từ nhà Hà đến nhà An là:', ['13 m', '18 m', '27 m', '36 m'], '36 m', ['gk-13-49', 280]),
  ], [
    bang('3 * 7', '9 * 3', '72 : 9', '18 : 3', '8 * 7', '6 * 6', '40 : 4', '63 : 7'),
    B('Bài 2. Đặt tính rồi tính', datTinh('762 + 28', '546 - 371')),
    B('Bài 3. Số?', [ln([timX('x × 7 = 49'), timX('x - 108 = 765'), timX('48 : x = 6'), timX('508 + x = 924')], 2)]),
    B('Bài 4. Viết phép tính thích hợp. Con kiến bò từ đỉnh A qua các đỉnh B, C của chiếc hộp dạng hình lập phương để đến chỗ miếng dưa ở đỉnh D. Quãng đường con kiến bò dài là:', [hinh('gk-13-50', 220, [ln([oPhepTinh(9, 3, '×', 'dm')])])]),
    B('Bài 5. Số?', [hinh('gk-14-52', 260, [ln(['1/2 số chú ong là [[n:9]] chú ong', '1/6 số chú ong là [[n:3]] chú ong'])])]),
    B('Bài 6. Hai chị em Hằng và Tuấn trồng 6 cây ổi, mỗi cây mất 5 phút. a) Trồng 6 cây ổi hết bao nhiêu phút? b) Khi bắt đầu trồng, đồng hồ chỉ như hình bên. Hỏi trồng xong 6 cây ổi vào lúc mấy giờ?', [hinh('gk-14-53', 150, [viet(2), ln(['a) Đáp số: [[n:30]] phút', 'b) Trồng xong lúc [[n:4]] giờ [[n:30]] phút'])])]),
  ]),
];
