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

export const GIOI_THIEU: Record<string, GioiThieu> = {
  'on-thi-hoc-ki-1-lop-1': {
    ten: 'ÔN THI HỌC KÌ 1 – 30 ĐỀ TOÁN',
    phu: 'Lớp 1 – Sách Kết nối tri thức với cuộc sống',
    moTa:
      'Bộ tài liệu gồm 10 phiếu ôn tập học kì 1, 30 đề kiểm tra cuối học kì I môn Toán lớp 1 và 4 phiếu Tiếng Việt, do Bé Hay Học biên soạn theo chương trình sách Kết nối tri thức với cuộc sống, bám sát cấu trúc đề kiểm tra định kì ở tiểu học. Mỗi đề Toán làm trong 35 phút, gồm Phần I. Trắc nghiệm (6 câu, 3 điểm) và Phần II. Tự luận (5 bài, 7 điểm), có phần kẻ ô li để con trình bày bài làm. Đề có nhiều hình vẽ để con đếm, nhận biết hình và viết phép tính thích hợp. Phần cuối tài liệu có đáp án và lời giải ngắn cho từng câu; các bài vận dụng có phần phân tích để con hiểu vì sao làm như vậy.',
    kienThuc: [
      { nhom: 'Số và phép tính', noiDung: 'Các số 0 – 10; nhiều hơn, ít hơn, bằng nhau; so sánh số; mấy và mấy (tách, gộp số); phép cộng, phép trừ trong phạm vi 10; viết phép tính thích hợp với tình huống.' },
      { nhom: 'Hình học', noiDung: 'Hình vuông, hình tròn, hình tam giác, hình chữ nhật; khối lập phương, khối hộp chữ nhật; vị trí, định hướng trong không gian (trên – dưới, phải – trái, ở giữa).' },
      { nhom: 'Vận dụng', noiDung: 'Tìm số theo cách đi ngược, xếp hàng, đếm số chân con vật, thêm – bớt liên tiếp, tháp số, các phép cộng có cùng kết quả.' },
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
