// Trang giới thiệu đầu bản in gói tài liệu (bìa): tên bộ, giới thiệu, nội dung kiến thức, hướng dẫn cho phụ huynh.
// Gói nào chưa có mục riêng ở đây thì bìa dựng từ subtitle + bullets trong packs.ts.

export type GioiThieu = {
  /** Dòng tên lớn trên bìa, vd. 'BỘ 30 ĐỀ KIỂM TRA CUỐI HỌC KÌ 1'. */
  ten: string;
  /** Dòng phụ dưới tên, vd. 'Môn Toán lớp 1 – Sách Kết nối tri thức với cuộc sống'. */
  phu: string;
  moTa: string;
  kienThuc: { nhom: string; noiDung: string }[];
  huongDan: string[];
};

export const NAM_HOC = '2026 – 2027';

/** Hướng dẫn chung cho bộ đề 40 phút lớp 2–5. */
const huongDan40 = (lop: number) => [
  'Cho con làm mỗi đề trong đúng 40 phút, không dùng máy tính, trình bày bài làm vào phần ô li.',
  'Chấm theo đáp án ở cuối bộ, ghi lại các lỗi sai rồi cho con làm lại đúng dạng đó ở đề tiếp theo.',
  'Mỗi tuần làm 3 – 4 đề, bắt đầu từ khoảng 3 tuần trước kì thi.',
  `Muốn con làm trên máy và được chấm điểm ngay: mở behayhoc.com/thi-lop-${lop}, chọn đề cùng số.`,
];

export const GIOI_THIEU: Record<string, GioiThieu> = {
  'de-hoc-ki-1-toan-lop-2': {
    ten: 'BỘ 20 ĐỀ KIỂM TRA CUỐI HỌC KÌ 1',
    phu: 'Môn Toán lớp 2 – Sách Kết nối tri thức với cuộc sống',
    moTa:
      'Bộ tài liệu gồm 20 đề kiểm tra cuối học kì I môn Toán lớp 2 do Bé Hay Học biên soạn theo chương trình sách Kết nối tri thức với cuộc sống, bám sát cấu trúc đề kiểm tra định kì ở tiểu học. Mỗi đề làm trong 40 phút, gồm Phần I. Trắc nghiệm (6 câu, 3 điểm) và Phần II. Tự luận (5 bài, 7 điểm), có phần kẻ ô li để con trình bày bài làm. Phần cuối tài liệu có đáp án và lời giải ngắn cho từng câu; các bài vận dụng có phần phân tích để con hiểu vì sao làm như vậy.',
    kienThuc: [
      { nhom: 'Số và phép tính', noiDung: 'Các số đến 100; số hạng – tổng, số bị trừ – số trừ – hiệu; nhiều hơn, ít hơn; cộng, trừ qua 10 trong phạm vi 20; cộng, trừ có nhớ trong phạm vi 100.' },
      { nhom: 'Đo lường', noiDung: 'Ki-lô-gam, lít; đề-xi-mét, xăng-ti-mét; ngày – giờ, giờ – phút; xem đồng hồ, xem lịch.' },
      { nhom: 'Hình học', noiDung: 'Điểm, đoạn thẳng; đường thẳng, đường cong, đường gấp khúc và độ dài đường gấp khúc; hình tứ giác.' },
      { nhom: 'Vận dụng', noiDung: 'Bài toán nhiều hơn, ít hơn; tìm số theo cách đi ngược; các bài suy luận ngắn.' },
    ],
    huongDan: huongDan40(2),
  },
  'de-hoc-ki-1-toan-lop-3': {
    ten: 'BỘ 20 ĐỀ KIỂM TRA CUỐI HỌC KÌ 1',
    phu: 'Môn Toán lớp 3 – Sách Kết nối tri thức với cuộc sống',
    moTa:
      'Bộ tài liệu gồm 20 đề kiểm tra cuối học kì I môn Toán lớp 3 do Bé Hay Học biên soạn theo chương trình sách Kết nối tri thức với cuộc sống, bám sát cấu trúc đề kiểm tra định kì ở tiểu học. Mỗi đề làm trong 40 phút, gồm Phần I. Trắc nghiệm (6 câu, 3 điểm) và Phần II. Tự luận (5 bài, 7 điểm), có phần kẻ ô li để con trình bày bài làm. Phần cuối tài liệu có đáp án và lời giải ngắn cho từng câu; các bài vận dụng có phần phân tích để con hiểu vì sao làm như vậy.',
    kienThuc: [
      { nhom: 'Số và phép tính', noiDung: 'Các số đến 1000; bảng nhân, bảng chia 2 – 9; nhân, chia số có hai, ba chữ số với (cho) số có một chữ số; chia có dư; gấp lên, giảm đi một số lần; một phần mấy; tìm thành phần chưa biết; biểu thức số.' },
      { nhom: 'Đo lường', noiDung: 'Mi-li-mét, gam, mi-li-lít, nhiệt độ; đổi đơn vị m, cm, kg, l.' },
      { nhom: 'Hình học', noiDung: 'Điểm ở giữa, trung điểm của đoạn thẳng; hình tròn (tâm, bán kính, đường kính); góc vuông, góc không vuông; tam giác, tứ giác, hình chữ nhật, hình vuông.' },
      { nhom: 'Vận dụng', noiDung: 'Bài toán hai bước tính; tìm số theo cách đi ngược; bài suy luận ngắn.' },
    ],
    huongDan: huongDan40(3),
  },
  'de-hoc-ki-1-toan-lop-4': {
    ten: 'BỘ 20 ĐỀ KIỂM TRA CUỐI HỌC KÌ 1',
    phu: 'Môn Toán lớp 4 – Sách Kết nối tri thức với cuộc sống',
    moTa:
      'Bộ tài liệu gồm 20 đề kiểm tra cuối học kì I môn Toán lớp 4 do Bé Hay Học biên soạn theo chương trình sách Kết nối tri thức với cuộc sống, bám sát cấu trúc đề kiểm tra định kì ở tiểu học. Mỗi đề làm trong 40 phút, gồm Phần I. Trắc nghiệm (6 câu, 3 điểm) và Phần II. Tự luận (5 bài, 7 điểm), có phần kẻ ô li để con trình bày bài làm. Phần cuối tài liệu có đáp án và lời giải ngắn cho từng câu; các bài vận dụng có phần phân tích để con hiểu vì sao làm như vậy.',
    kienThuc: [
      { nhom: 'Số và phép tính', noiDung: 'Số có nhiều chữ số (lớp triệu); hàng và lớp; so sánh; làm tròn số; dãy số tự nhiên; số chẵn, số lẻ; biểu thức chứa chữ; cộng, trừ số có nhiều chữ số; tính chất giao hoán, kết hợp; tìm hai số khi biết tổng và hiệu; bài toán ba bước tính.' },
      { nhom: 'Đo lường', noiDung: 'Yến, tạ, tấn; giây, thế kỉ; đề-xi-mét vuông, mét vuông, mi-li-mét vuông; đo góc, đơn vị độ.' },
      { nhom: 'Hình học', noiDung: 'Góc nhọn, góc tù, góc bẹt; hai đường thẳng vuông góc, song song; hình bình hành, hình thoi.' },
      { nhom: 'Vận dụng', noiDung: 'Tính bằng cách thuận tiện; bài toán về số và chữ số; suy luận nhiều bước.' },
    ],
    huongDan: huongDan40(4),
  },
  'de-hoc-ki-1-toan-lop-5': {
    ten: 'BỘ 20 ĐỀ KIỂM TRA CUỐI HỌC KÌ 1',
    phu: 'Môn Toán lớp 5 – Sách Kết nối tri thức với cuộc sống',
    moTa:
      'Bộ tài liệu gồm 20 đề kiểm tra cuối học kì I môn Toán lớp 5 do Bé Hay Học biên soạn theo chương trình sách Kết nối tri thức với cuộc sống, bám sát cấu trúc đề kiểm tra định kì ở tiểu học. Mỗi đề làm trong 40 phút, gồm Phần I. Trắc nghiệm (6 câu, 3 điểm) và Phần II. Tự luận (5 bài, 7 điểm), có phần kẻ ô li để con trình bày bài làm. Phần cuối tài liệu có đáp án và lời giải ngắn cho từng câu; các bài vận dụng có phần phân tích để con hiểu vì sao làm như vậy.',
    kienThuc: [
      { nhom: 'Số và phép tính', noiDung: 'Phân số, hỗn số; tìm hai số khi biết tổng (hiệu) và tỉ số; số thập phân: đọc, viết, so sánh, làm tròn; cộng, trừ, nhân, chia số thập phân; nhân, chia nhẩm với 10, 100, 1000 và 0,1; 0,01; …' },
      { nhom: 'Đo lường', noiDung: 'Viết số đo độ dài, khối lượng, diện tích dưới dạng số thập phân; ki-lô-mét vuông, héc-ta.' },
      { nhom: 'Hình học', noiDung: 'Hình tam giác, hình thang và diện tích; đường tròn, chu vi và diện tích hình tròn.' },
      { nhom: 'Vận dụng', noiDung: 'Tính bằng cách thuận tiện; bài toán tính nhầm vì đặt sai dấu phẩy; suy luận nhiều bước.' },
    ],
    huongDan: huongDan40(5),
  },
  'de-hoc-ki-1-toan-lop-1': {
    ten: 'BỘ 30 ĐỀ KIỂM TRA CUỐI HỌC KÌ 1',
    phu: 'Môn Toán lớp 1 – Sách Kết nối tri thức với cuộc sống',
    moTa:
      'Bộ tài liệu gồm 30 đề kiểm tra cuối học kì I môn Toán lớp 1 do Bé Hay Học biên soạn theo chương trình sách Kết nối tri thức với cuộc sống, bám sát cấu trúc đề kiểm tra định kì ở tiểu học. Mỗi đề làm trong 35 phút, gồm Phần I. Trắc nghiệm (8 câu, 4 điểm) và Phần II. Tự luận (6 bài, 6 điểm), có phần kẻ ô li để con trình bày bài làm. Đề có nhiều hình vẽ để con đếm, nhận biết hình và viết phép tính thích hợp. Phần cuối tài liệu có đáp án và lời giải ngắn cho từng câu; các bài vận dụng có phần phân tích để con hiểu vì sao làm như vậy.',
    kienThuc: [
      { nhom: 'Số và phép tính', noiDung: 'Các số 0 – 10; nhiều hơn, ít hơn, bằng nhau; so sánh số; sắp xếp số; lớn nhất, bé nhất; tách, gộp số; phép cộng, phép trừ trong phạm vi 10, phép tính ba số; số điền ô trống; điền dấu >, <, =, +, −; bài toán có lời văn; xem tranh viết phép tính.' },
      { nhom: 'Hình học', noiDung: 'Hình vuông, hình tròn, hình tam giác, hình chữ nhật; khối lập phương, khối hộp chữ nhật; vị trí, định hướng trong không gian (trên – dưới, phải – trái, ở giữa).' },
      { nhom: 'Vận dụng', noiDung: 'Tìm số theo cách đi ngược, xếp hàng, đếm số chân con vật, thêm – bớt liên tiếp, tháp số, đếm khối, đếm hình ghép, các phép cộng có cùng kết quả.' },
    ],
    huongDan: [
      'Cho con làm mỗi đề trong đúng 35 phút, không dùng máy tính, trình bày bài làm vào phần ô li.',
      'Chấm theo đáp án ở cuối bộ, ghi lại các lỗi sai rồi cho con làm lại đúng dạng đó ở đề tiếp theo.',
      'Mỗi tuần làm 3 – 4 đề, bắt đầu từ khoảng 3 tuần trước kì thi.',
      'Muốn con làm trên máy và được chấm điểm ngay: mở behayhoc.com/thi-lop-1, chọn đề cùng số.',
    ],
  },
  'on-thi-hoc-ki-1-lop-1': {
    ten: 'ÔN THI HỌC KÌ 1 – 30 ĐỀ TOÁN',
    phu: 'Lớp 1 – Sách Kết nối tri thức với cuộc sống',
    moTa:
      'Bộ tài liệu gồm 10 phiếu ôn tập học kì 1, 30 đề kiểm tra cuối học kì I môn Toán lớp 1 và 4 phiếu Tiếng Việt, do Bé Hay Học biên soạn theo chương trình sách Kết nối tri thức với cuộc sống, bám sát cấu trúc đề kiểm tra định kì ở tiểu học. Mỗi đề Toán làm trong 35 phút, gồm Phần I. Trắc nghiệm (8 câu, 4 điểm) và Phần II. Tự luận (6 bài, 6 điểm), có phần kẻ ô li để con trình bày bài làm. Đề có nhiều hình vẽ để con đếm, nhận biết hình và viết phép tính thích hợp. Phần cuối tài liệu có đáp án và lời giải ngắn cho từng câu; các bài vận dụng có phần phân tích để con hiểu vì sao làm như vậy.',
    kienThuc: [
      { nhom: 'Số và phép tính', noiDung: 'Các số 0 – 10; nhiều hơn, ít hơn, bằng nhau; so sánh số; sắp xếp số; lớn nhất, bé nhất; tách, gộp số; phép cộng, phép trừ trong phạm vi 10, phép tính ba số; số điền ô trống; điền dấu >, <, =, +, −; bài toán có lời văn; xem tranh viết phép tính.' },
      { nhom: 'Hình học', noiDung: 'Hình vuông, hình tròn, hình tam giác, hình chữ nhật; khối lập phương, khối hộp chữ nhật; vị trí, định hướng trong không gian (trên – dưới, phải – trái, ở giữa).' },
      { nhom: 'Vận dụng', noiDung: 'Tìm số theo cách đi ngược, xếp hàng, đếm số chân con vật, thêm – bớt liên tiếp, tháp số, đếm khối, đếm hình ghép, các phép cộng có cùng kết quả.' },
      { nhom: 'Tiếng Việt', noiDung: 'Chính tả g/gh, x/s, ua/ưa, ch/tr và phiếu ôn giữa kì.' },
      { nhom: 'Tiếng Anh', noiDung: 'Đề ôn tập và đề cuối học kì có bài nghe (quét mã QR trên tờ đề để nghe).' },
    ],
    huongDan: [
      'Cho con làm mỗi đề trong đúng 35 phút, không dùng máy tính, trình bày bài làm vào phần ô li.',
      'Chấm theo đáp án ở cuối bộ, ghi lại các lỗi sai rồi cho con làm lại đúng dạng đó ở đề tiếp theo.',
      'Mỗi tuần làm 3 – 4 đề, bắt đầu từ khoảng 3 tuần trước kì thi; làm hết phiếu ôn tập trước rồi mới làm đề.',
      'Muốn con làm trên máy và được chấm điểm ngay: mở behayhoc.com/thi-lop-1, chọn đề cùng số.',
    ],
  },
};
