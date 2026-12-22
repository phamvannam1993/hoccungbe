// Toán lớp 4 — chép từ thư mục "de thi toan lop 4": 5 đề kiểm tra giữa kì 1 (Đề 1, 3 từ bản Word; Đề 2, 4, 5
// từ PDF có hướng dẫn giải). 20 đề cuối học kì 1 nằm ở de-toan-hk1.ts (tự soạn). Hình vẽ cắt từ PDF
// (public/thi-lop-4), đã xoá chữ chìm. Phép tính tự tính bằng ev(); góc / cạnh đếm trên hình và đối chiếu lời giải.

import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';

const I = (n: string) => `/thi-lop-4/${n}`;

const sach = (expr: string) => expr.replace(/×|x(?=\s*\d)/g, '*').replace(/:/g, '/').replace(/−|–/g, '-');
/** Tính biểu thức số tự nhiên: + − × : và ngoặc; chia phải hết. */
export function ev(expr: string): number {
  const js = sach(expr);
  if (!/^[\d\s+\-*/()]+$/.test(js)) throw new Error(`Biểu thức lạ: ${expr}`);
  const v = Function(`"use strict";return (${js})`)() as number;
  if (!Number.isInteger(v) || v < 0) throw new Error(`Kết quả không phải số tự nhiên: ${expr} = ${v}`);
  return v;
}
const evR = (expr: string) => Function(`"use strict";return (${sach(expr)})`)() as number;
const dep = (s: string) => s.replace(/ - /g, ' − ').replace(/ \* /g, ' × ');

/** Tìm x để đẳng thức đúng. x ở số hạng / thừa số / số bị chia → giải tuyến tính; x ở số chia → thử dần. */
function giai(eq: string): number {
  const [l, r] = eq.split('=');
  const thay = (s: string, x: number) => s.replace(/\b[xya]\b/g, String(x));
  const dung = (x: number) => {
    try {
      return ev(thay(l, x)) === ev(thay(r, x));
    } catch {
      return false;
    }
  };
  const g = (x: number) => evR(thay(l, x)) - evR(thay(r, x));
  const g0 = g(0);
  const g1 = g(1);
  if (Number.isFinite(g0) && g1 !== g0) {
    const x = Math.round(-g0 / (g1 - g0));
    if (x >= 0 && dung(x)) return x;
  }
  for (let x = 1; x <= 5000; x++) if (dung(x)) return x;
  throw new Error(`Không giải được: ${eq}`);
}
const timX = (eq: string, bien = 'x') => `${dep(eq)}   →   ${bien} = [[N:${giai(eq)}]]`;
const tinh = (e: string) => `${dep(e)} = [[n:${ev(e)}]]`;
/** Đặt tính: + − × theo cột; chia ghi thương (và số dư nếu có). */
const datTinh = (...es: string[]): RawBlock[] => {
  const cot = es.filter((e) => !e.includes(':'));
  const chia = es.filter((e) => e.includes(':'));
  const out: RawBlock[] = [];
  if (cot.length) out.push({ t: 'cols', items: cot.map((e) => `${e.replace('-', '−')} = ${ev(e)}`) });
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

const gk = (n: number, desc: string, tn: RawBai[], tl: RawBai[], diemTn = 0.5): RawPhieu => ({
  slug: `toan-lop-4-giua-ki-1-de-${n}`,
  title: `Đề kiểm tra giữa kì 1 – Toán lớp 4 – Đề ${n}`,
  description: desc,
  mon: 'toan',
  kieu: 'giua-ki',
  head: ['ĐỀ KIỂM TRA GIỮA HỌC KÌ I – TOÁN 4', `ĐỀ SỐ ${n}`, ' 4'],
  thoiGian: 40,
  phan: { 0: 'I. Trắc nghiệm (4 điểm)', [tn.length]: 'II. Tự luận (6 điểm)' },
  bai: [...tn.map((b) => ({ ...b, diem: b.diem ?? diemTn })), ...tl],
});
const T = (q: string, opts: string[], ans: string, anh?: [string, number], diem?: number) => B(q, [anh ? hinh(anh[0], anh[1], [mc('', opts, ans)]) : mc('', opts, ans)], diem);

/* ───────────── 5 đề giữa kì I ───────────── */

export const DE_GK4: RawPhieu[] = [
  gk(1, 'Đọc viết số, giá trị chữ số, trung bình cộng, đổi tấn – kg, phút – giây, góc, tổng – hiệu, chu vi hình chữ nhật.', [
    T('Câu 1. Số “Sáu trăm mười lăm nghìn không trăm bảy mươi tám” viết là:', ['610 578', '615 078', '6 150 078', '615 780'], '615 078'),
    T('Câu 2. Trong các số dưới đây, chữ số 7 trong số nào có giá trị là 7000?', ['71 608', '57 312', '570 064', '703 890'], '57 312'),
    T('Câu 3. Lớp 4A có 35 học sinh, lớp 4B có 38 học sinh, lớp 4C có 32 học sinh. Hỏi trung bình mỗi lớp có bao nhiêu học sinh?', ['35 học sinh', '33 học sinh', '32 học sinh', '105 học sinh'], '35 học sinh'),
    T('Câu 4. 3 tấn 54 kg = …….. kg. Số thích hợp điền vào chỗ chấm là:', ['30540', '3540', '3054', '3504'], '3054'),
    T('Câu 5. Số thích hợp điền vào chỗ chấm 6 phút 18 giây = …..… giây là:', ['198', '378', '318', '360'], '378'),
    T('Câu 6. Số lớn nhất trong các số 673 412; 627 421; 624 721; 687 421 là:', ['673 412', '627 421', '624 721', '687 421'], '687 421'),
    T('Câu 7. Với a là số lẻ lớn nhất có 1 chữ số thì biểu thức 1250 + 5 × a có giá trị là:', ['1255', '11295', '1290', '1295'], '1295'),
    T('Câu 8. Hình dưới đây có:', ['2 góc vuông, 2 góc nhọn', '2 góc vuông, 2 góc tù', '2 góc vuông, 1 góc nhọn, 1 góc tù', '1 góc vuông, 2 góc nhọn, 1 góc tù'], '2 góc vuông, 1 góc nhọn, 1 góc tù', ['gk1-c8', 240]),
  ], [
    B('Câu 1 (1 điểm). Đặt tính rồi tính:', datTinh('514626 + 8236', '987864 - 783259'), 1),
    B('Câu 2 (2 điểm)', [ln(['a) Tính giá trị của biểu thức: ' + tinh('11142 : 9 + 7256 × 3'), 'b) Tìm x, biết: ' + timX('90532 - x = 26735')])], 2),
    B('Câu 3 (2 điểm). Hai thửa ruộng thu hoạch được tất cả 3 tấn 7 tạ thóc. Biết rằng thửa ruộng thứ nhất thu hoạch được ít hơn thửa ruộng thứ hai là 500 kg. Hỏi mỗi thửa ruộng thu được bao nhiêu ki-lô-gam thóc?', loiVan(['Đáp số: Thửa thứ nhất: [[n:1600]] kg thóc;  Thửa thứ hai: [[n:2100]] kg thóc']), 2),
    B('Câu 4 (1 điểm). Một mảnh đất hình chữ nhật có chiều rộng 25 m, chiều dài gấp 4 lần chiều rộng. Tính chu vi mảnh đất hình chữ nhật đó.', loiVan(['Đáp số: [[n:250]] m']), 1),
  ]),
  gk(2, 'Giá trị chữ số, số lớn nhất, đổi tấn – tạ, phút – giây, diện tích hình chữ nhật, thế kỉ, góc, trung bình cộng, tổng – hiệu.', [
    T('Câu 1. Giá trị của chữ số 8 trong số 123 846 579 là:', ['80', '800', '8000', '800 000'], '800 000'),
    T('Câu 2. Số lớn nhất gồm 5 chữ số khác nhau là:', ['99998', '98756', '98765', '99987'], '98765'),
    T('Câu 3. 6 tấn 45 tạ = ........... tạ. Số cần điền là:', ['645', '105', '1005', '6045'], '105'),
    T('Câu 4. 2 phút 25 giây = .............. giây. Số cần điền là:', ['115', '125', '135', '145'], '145'),
    T('Câu 5. Một hình chữ nhật có chu vi là 36 cm, chiều rộng bằng 6 cm. Diện tích của hình chữ nhật đó là:', ['72 cm²', '36 cm²', '108 cm²', '48 cm²'], '72 cm²'),
    T('Câu 6. Bác Hồ đọc bản tuyên ngôn độc lập năm 1945. Năm đó thuộc thế kỉ nào?', ['XVIII', 'XX', 'XIX', 'XXI'], 'XX'),
    B('Câu 7. Điền số vào chỗ trống: Trong hình bên:', [hinh('gk2-c7', 240, [ln(['a) Tam giác ADC có [[n:2]] góc nhọn, [[n:1]] góc vuông.', 'b) Tứ giác ABCD có [[n:1]] góc tù.'])])], 1),
  ], [
    B('Câu 1 (1 điểm). Đặt tính rồi tính:', datTinh('182954 + 24643', '628362 - 48272'), 1),
    B('Câu 2 (1 điểm)', [ln(['a) Tính giá trị của biểu thức 1568 – m × n với m = 148, n = 3:   ' + tinh('1568 - 148 × 3'), 'b) Tính bằng cách thuận tiện nhất: ' + tinh('677 + 969 + 123 + 31')])], 1),
    B('Câu 3 (2 điểm). Hải có 36 viên bi, Hà có 48 viên bi và Nam có số bi nhiều hơn trung bình cộng của Hải và Hà là 15 viên. Tính trung bình số bi của ba bạn?', loiVan(['Đáp số: [[n:47]] viên bi']), 2),
    B('Câu 4 (2 điểm). Trong thư viện có 1842 quyển sách. Trong đó sách giáo khoa nhiều hơn sách đọc thêm là 916 quyển. Hỏi thư viện đó có bao nhiêu quyển sách mỗi loại?', loiVan(['Đáp số: Sách giáo khoa: [[n:1379]] quyển;  Sách đọc thêm: [[n:463]] quyển']), 2),
  ]),
  gk(3, 'Hàng và lớp, viết số, so sánh số, đổi tấn – kg, diện tích, thế kỉ, đếm góc, trung bình cộng, tổng – hiệu.', [
    T('Câu 1. Chữ số 5 trong số 950 174 thuộc hàng ........, lớp ..........', ['Hàng nghìn, lớp nghìn', 'Hàng trăm, lớp đơn vị', 'Hàng trăm nghìn, lớp nghìn', 'Hàng chục nghìn, lớp nghìn'], 'Hàng chục nghìn, lớp nghìn'),
    T('Câu 2. Số gồm 8 triệu, 4 chục nghìn, 5 chục, 9 đơn vị viết là:', ['84 000 059', '8 400 059', '8 040 059', '80 400 059'], '8 040 059'),
    T('Câu 3. Chữ cái a được thay bằng chữ số nào để 462a27 > 462 885?', ['6', '7', '8', '9'], '9'),
    T('Câu 4. 4 tấn 8kg = ............ kg', ['408', '4080', '480', '4008'], '4008'),
    T('Câu 5. Một hình chữ nhật có chiều dài 15cm, chiều rộng bằng 1/3 chiều dài. Vậy diện tích của hình chữ nhật đó là:', ['75 cm²', '5 cm²', '20 cm²', '40 cm²'], '75 cm²'),
    T('Câu 6. Năm 1647 thuộc thế kỉ ..............', ['XV', 'XVII', 'XIV', 'XVI'], 'XVII'),
  ], [
    B('Câu 1 (1 điểm). Đặt tính rồi tính:', datTinh('260482 + 58283', '83752 - 62748'), 1),
    B('Câu 2 (1 điểm). Điền số vào chỗ trống. Trong hình vẽ có:', [hinh('gk3-c2', 260, [ln(['[[n:4]] góc nhọn', '[[n:2]] góc vuông', '[[n:2]] góc tù', '[[n:1]] góc bẹt'], 2)])], 1),
    B('Câu 3 (2 điểm). Trung bình cộng số tuổi của hai bố con Mai là 26 tuổi. Tính tuổi của mỗi người, biết bố hơn Mai 28 tuổi.', loiVan(['Đáp số: Bố: [[n:40]] tuổi;  Mai: [[n:12]] tuổi']), 2),
    B('Câu 4 (2 điểm). Một cửa hàng có 2 bao gạo nếp, mỗi bao cân nặng 38kg và 6 bao gạo tẻ, mỗi bao cân nặng 54kg. Trung bình mỗi bao gạo cân nặng bao nhiêu ki-lô-gam?', loiVan(['Đáp số: [[n:50]] kg']), 2),
  ], 4 / 6),
  gk(4, 'Giá trị chữ số, trung bình cộng, thế kỉ, tìm x, tổng – hiệu, diện tích hình vuông, đổi tấn – kg, xem lịch, đếm góc.', [
    T('Câu 1. Giá trị của chữ số 6 trong số 176 829 891 là:', ['6 000', '60 000', '600 000', '6 000 000'], '6 000 000'),
    T('Câu 2. Trung bình cộng của các số 92, 18, 47, 63 là:', ['55', '54', '53', '52'], '55'),
    T('Câu 3. Nhà Trần thành lập năm 1226, đó là thế kỉ thứ mấy?', ['X', 'XI', 'XII', 'XIII'], 'XIII'),
    T('Câu 4. Tìm x, biết: x – 97128 = 5267', ['x = 91861', 'x = 102395', 'x = 102359', 'x = 102385'], 'x = 102395'),
    T('Câu 5. Hai tấm vải dài 135m, tấm vải xanh dài hơn tấm vải hoa 9m. Hỏi mỗi tấm vải dài bao nhiêu mét?', ['63m và 72m', '62m và 73m', '60m và 75m', '67m và 71m'], '63m và 72m'),
    T('Câu 6. Một mảnh đất hình vuông có chu vi bằng 96 m. Diện tích của mảnh đất bằng:', ['120 m²', '384 m²', '576 m²', '192 m²'], '576 m²'),
    T('Câu 7. Số cần điền vào chỗ chấm 3052 kg = …… tấn ……. kg là:', ['3 tấn 520 kg', '30 tấn 52 kg', '3 tấn 52 kg', '3 tấn 502 kg'], '3 tấn 52 kg'),
    T('Câu 8. Thứ bảy này là ngày 26 tháng 8 thì thứ bảy tuần tới là:', ['1 tháng 9', '2 tháng 9', '3 tháng 9', '4 tháng 9'], '2 tháng 9'),
  ], [
    B('Câu 1 (1 điểm). Đặt tính rồi tính:', datTinh('85953 + 68494', '79357 - 55738'), 1),
    B('Câu 2 (1 điểm). Cho hình vẽ sau:', [hinh('gk4-c2', 150, [ln(['a) Hình vẽ trên có số góc vuông là: [[n:4]] góc vuông.', 'b) Hình vẽ trên có số góc nhọn là: [[n:2]] góc nhọn.', 'c) Hình vẽ trên có số góc tù là: [[n:2]] góc tù.'])])], 1),
    B('Câu 3 (2 điểm). Một thửa ruộng hình chữ nhật có chu vi là 50 m. Nếu bớt chiều dài đi 7m thì được chiều rộng. Tính diện tích của thửa ruộng hình chữ nhật đó.', loiVan(['Đáp số: [[n:144]] m²']), 2),
    B('Câu 4 (2 điểm). Tính bằng cách thuận tiện:', [ln(['a) ' + tinh('54397 + 2457 + 5603 + 1543'), 'b) ' + tinh('913 + 6742 + 1089 - 742 - 13 + 11')])], 2),
  ]),
  gk(5, 'Đọc số, so sánh số, thế kỉ, góc, trung bình cộng, đổi tấn – kg, giờ – phút, kg – dag, đặt tính, diện tích, tính thuận tiện.', [
    T('Câu 1. Số 37 682 915 được đọc là:', ['Ba bảy triệu tám trăm sáu mươi hai nghìn chín trăm mười năm', 'Ba mươi bảy triệu sáu trăm tám hai nghìn chín trăm', 'Ba mươi bảy triệu sáu trăm tám mươi hai nghìn chín trăm mười lăm', 'Ba mươi bảy triệu tám trăm sáu mươi hai nghìn chín trăm mười lăm'], 'Ba mươi bảy triệu sáu trăm tám mươi hai nghìn chín trăm mười lăm'),
    T('Câu 2. Số lớn nhất trong các số 927 852; 927 174; 927 847; 927 902 là:', ['927 852', '927 174', '927 847', '927 902'], '927 902'),
    T('Câu 3. Năm 1523 thuộc thế kỉ:', ['Thế kỉ XVII', 'Thế kỉ XIV', 'Thế kỉ XV', 'Thế kỉ XVI'], 'Thế kỉ XVI'),
    T('Câu 4. Hình bên có:', ['1 góc bẹt, 1 góc tù, 5 góc vuông và 1 góc nhọn', '1 góc bẹt, 5 góc vuông, 2 góc nhọn', '1 góc bẹt, 1 góc tù, 5 góc vuông, 2 góc nhọn', '1 góc bẹt, 1 góc tù, 4 góc vuông, 2 góc nhọn'], '1 góc bẹt, 1 góc tù, 5 góc vuông, 2 góc nhọn', ['gk5-c4', 130]),
    T('Câu 5. Trung bình cộng của hai số là 218. Biết số thứ nhất là 198. Số thứ hai là:', ['238', '20', '208', '178'], '238'),
    T('Câu 6. 5 tấn 7 yến = ……. kg', ['570', '5700', '5070', '5007'], '5070'),
    T('Câu 7. 7 giờ 32 phút = ……… phút', ['732 phút', '7032 phút', '432 phút', '452 phút'], '452 phút'),
    T('Câu 8. 6kg 7dag > ……….. dag', ['67', '607', '670', '760'], '67'),
  ], [
    B('Câu 1 (1 điểm).', [
      ln([
        'a) Viết số gồm 4 triệu, 9 trăm nghìn, 6 nghìn, 7 trăm, 2 chục: [[n:4906720]]',
        'b) Đọc số 325 004 789: [[w:ba trăm hai mươi lăm triệu không trăm linh bốn nghìn bảy trăm tám mươi chín|ba trăm hai mươi lăm triệu không trăm lẻ bốn nghìn bảy trăm tám mươi chín|ba trăm hai mươi lăm triệu không trăm linh tư nghìn bảy trăm tám mươi chín|ba trăm hai mươi lăm triệu không trăm lẻ tư nghìn bảy trăm tám mươi chín]]',
      ]),
    ], 1),
    B('Câu 2 (2 điểm). Đặt tính rồi tính:', datTinh('378427 + 419384', '516234 - 24927', '23096 × 5', '29754 : 8'), 2),
    B('Câu 3 (2 điểm). Một hình chữ nhật có chu vi là 188 cm, chiều dài hơn chiều rộng là 30 cm. Tính diện tích hình chữ nhật đó.', loiVan(['Đáp số: [[n:1984]] cm²']), 2),
    B('Câu 4 (1 điểm). Tính bằng cách thuận tiện nhất:', [ln([tinh('1463 + 267 + 1537 + 873 + 1733')])], 1),
  ]),
];
