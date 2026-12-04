/**
 * Thẻ "Cô dạy thế này" cho bố mẹ — 30 giây đọc trước khi kèm con: cách cô dạy theo sách mới
 * (CT GDPT 2018), lỗi con hay mắc, câu gợi ý thay cho đáp án.
 * Phụ huynh dạy theo kinh nghiệm cũ / khác cách cô là nguồn cãi nhau giờ kèm bài tối (57% lượt học 19–22h).
 * Khớp theo tên bài + môn: mẫu cụ thể đứng trước, mẫu chung đứng sau.
 */

export type TheCoDay = { chuDe: string; coDay: string[]; haySai: string[]; hoiCon: string[] };
type Mau = TheCoDay & { mon: 'math' | 'language' | 'english'; khop: RegExp };

const MAU: Mau[] = [
  // ── Toán ──
  {
    mon: 'math', khop: /cộng.*(qua 10|có nhớ)|bảng cộng \(qua 10\)/i, chuDe: 'Cộng có nhớ / qua 10',
    coDay: [
      'Trong phạm vi 20, cô dạy "tách để làm tròn 10": 9 + 5 → tách 5 = 1 + 4, 9 + 1 = 10, 10 + 4 = 14.',
      'Số có hai chữ số: đặt tính thẳng cột, cộng hàng đơn vị trước; được từ 10 trở lên thì viết hàng đơn vị, nhớ 1 sang hàng chục.',
    ],
    haySai: ['Quên cộng số nhớ: 38 + 25 ra 53 thay vì 63.', 'Đặt tính lệch cột, cộng từ trái sang.'],
    hoiCon: ['"Hàng đơn vị cộng được mấy? Viết mấy, nhớ mấy?"', '"Muốn đủ 10 thì 9 cần thêm mấy?"'],
  },
  {
    mon: 'math', khop: /trừ.*(qua 10|có nhớ)|bảng trừ \(qua 10\)/i, chuDe: 'Trừ có nhớ / qua 10',
    coDay: [
      'Trong phạm vi 20, cô dạy tách số trừ: 13 − 5 → tách 5 = 3 + 2, 13 − 3 = 10, 10 − 2 = 8.',
      'Đặt tính: hàng đơn vị số trên nhỏ hơn thì mượn 1 chục (thêm 10), sau đó hàng chục phải trả 1.',
    ],
    haySai: ['Lấy số lớn trừ số bé ở mỗi cột: 52 − 27 ra 35.', 'Mượn rồi quên trả ở hàng chục: ra 35 thay vì 25.'],
    hoiCon: ['"2 có trừ được 7 không? Vậy mình làm sao?"', '"Đã mượn 1 chục thì hàng chục còn mấy?"'],
  },
  {
    mon: 'math', khop: /bảng nhân|bảng chia/i, chuDe: 'Bảng nhân, bảng chia',
    coDay: [
      'Phép nhân là cộng nhiều số giống nhau: 3 × 4 = 3 + 3 + 3 + 3 (3 được lấy 4 lần).',
      'Phép chia là chia đều; cô dạy dùng bảng nhân để tìm kết quả chia: 12 : 3 = 4 vì 3 × 4 = 12.',
    ],
    haySai: ['Nhớ thuộc lòng nhưng không hiểu, quên một dòng là bí.', 'Nhầm thứ tự: 3 × 4 hiểu thành 4 được lấy 3 lần (kết quả vẫn đúng, nhưng giải toán có lời sẽ nhầm).'],
    hoiCon: ['"3 × 4 nghĩa là lấy mấy, mấy lần?"', '"Quên 7 × 8 thì từ 7 × 7 = 49 cộng thêm mấy?"'],
  },
  {
    mon: 'math', khop: /tìm thành phần|biểu thức chứa chữ|tìm x/i, chuDe: 'Tìm thành phần chưa biết',
    coDay: [
      'Gọi đúng tên: số hạng + số hạng = tổng; số bị trừ − số trừ = hiệu; thừa số × thừa số = tích.',
      'Muốn tìm số hạng thì lấy tổng trừ số hạng kia — rồi thay vào thử lại.',
    ],
    haySai: ['Làm ngược phép: x − 5 = 12 lại lấy 12 − 5.', 'Không thử lại nên không tự phát hiện sai.'],
    hoiCon: ['"x là số gì trong phép tính này — số bị trừ hay số trừ?"', '"Thay số con tìm được vào xem có đúng không?"'],
  },
  {
    mon: 'math', khop: /bài toán|hơn, kém|thêm, bớt|ba bước|tổng và hiệu/i, chuDe: 'Toán có lời văn',
    coDay: [
      'Bốn bước: đọc kỹ đề — tóm tắt (sơ đồ đoạn thẳng) — chọn phép tính — viết câu lời giải, phép tính, đáp số có đơn vị.',
      '"Nhiều hơn / thêm" thường là phép cộng, "ít hơn / bớt" thường là trừ — nhưng cô dạy hiểu nghĩa, không đoán theo chữ.',
    ],
    haySai: ['Đọc lướt, thấy "nhiều hơn" là cộng dù đề hỏi số bé hơn.', 'Thiếu câu lời giải hoặc thiếu đơn vị ở đáp số.'],
    hoiCon: ['"Đề cho biết gì? Hỏi gì?"', '"Con vẽ hai đoạn thẳng xem bên nào dài hơn?"'],
  },
  {
    mon: 'math', khop: /nhân số|chia số|nhân với|chia cho/i, chuDe: 'Nhân, chia số nhiều chữ số',
    coDay: ['Nhân: đặt tính, nhân lần lượt từ phải sang trái, có nhớ thì cộng vào lượt sau.', 'Chia: chia lần lượt từ trái sang phải — chia, nhân, trừ, hạ.'],
    haySai: ['Nhân xong quên cộng số nhớ.', 'Chia quên hạ chữ số tiếp theo hoặc quên viết 0 ở thương.'],
    hoiCon: ['"Lượt này nhân được mấy, viết mấy, nhớ mấy?"', '"Hạ xong được số mấy? Chia được không?"'],
  },
  {
    mon: 'math', khop: /phân số|hỗn số/i, chuDe: 'Phân số',
    coDay: ['Mẫu số: chia đều thành mấy phần; tử số: lấy mấy phần.', 'Cộng, trừ khác mẫu: quy đồng mẫu số trước, rồi cộng tử, giữ mẫu.'],
    haySai: ['Cộng cả tử với tử, mẫu với mẫu: 1/2 + 1/3 = 2/5.', 'Không rút gọn kết quả.'],
    hoiCon: ['"Cái bánh chia mấy phần bằng nhau? Con lấy mấy phần?"', '"Hai mẫu số này đã giống nhau chưa?"'],
  },
  {
    mon: 'math', khop: /số thập phân/i, chuDe: 'Số thập phân',
    coDay: ['Phần nguyên bên trái dấu phẩy, phần thập phân bên phải: hàng phần mười, phần trăm, phần nghìn.', 'Cộng trừ: đặt dấu phẩy thẳng cột.'],
    haySai: ['Nghĩ 0,15 lớn hơn 0,9 vì 15 > 9.', 'Đặt tính lệch dấu phẩy.'],
    hoiCon: ['"Thêm số 0 cho đủ chữ số rồi so: 0,90 và 0,15?"', '"Dấu phẩy hai số đã thẳng cột chưa?"'],
  },
  {
    mon: 'math', khop: /hình|khối|góc|trung điểm|đoạn thẳng|vị trí|lắp ghép/i, chuDe: 'Hình học',
    coDay: ['Nhận dạng qua đồ vật thật quanh nhà, sờ cạnh, đếm đỉnh.', 'Lớp lớn: dùng ê-ke, thước đo góc, com-pa đúng cách.'],
    haySai: ['Chỉ nhận ra hình khi đặt "đúng chiều" như trong sách.', 'Đếm thiếu hình khi các hình chồng lên nhau.'],
    hoiCon: ['"Trong bếp có đồ gì hình tròn? Hình hộp chữ nhật?"', '"Con đếm theo thứ tự nào để không sót?"'],
  },
  {
    mon: 'math', khop: /ki-lô-gam|lít|độ dài|đo lường|đơn vị đo|ước lượng|yến|tạ|tấn|mét|giây|thế kỉ|diện tích|héc-ta/i, chuDe: 'Đo lường, đơn vị',
    coDay: ['Cô cho con cầm, cân, đo đồ thật trước rồi mới làm bài.', 'Đổi đơn vị dựa vào bảng đơn vị, viết đơn vị sau mỗi số.'],
    haySai: ['Quên viết đơn vị.', 'Đổi ngược chiều (từ lớn sang bé lại chia).'],
    hoiCon: ['"Chai nước nhà mình chứa khoảng mấy lít?"', '"Từ mét sang xăng-ti-mét thì số to ra hay nhỏ đi?"'],
  },
  {
    mon: 'math', khop: /giờ|đồng hồ|lịch|ngày trong tuần|ngày, tháng/i, chuDe: 'Xem giờ, xem lịch',
    coDay: ['Kim ngắn chỉ giờ, kim dài chỉ phút; lớp 1 học giờ đúng (kim dài chỉ số 12).', 'Gắn giờ với việc thật: 7 giờ đi học, 9 giờ đi ngủ.'],
    haySai: ['Đọc nhầm kim dài thành giờ.', 'Lớp 2–3: 8 giờ 45 phút đọc thành "9 giờ 45".'],
    hoiCon: ['"Kim ngắn đang chỉ số mấy?"', '"Hôm nay thứ mấy? Ngày mai là thứ mấy?"'],
  },
  {
    mon: 'math', khop: /so sánh|nhiều hơn, ít hơn|dài hơn|liền trước|liền sau|tia số/i, chuDe: 'So sánh số',
    coDay: ['Lớp 1: ghép cặp đồ vật một – một để thấy bên nào thừa ra.', 'Số có hai chữ số: so hàng chục trước, bằng nhau mới so hàng đơn vị.'],
    haySai: ['Nhầm dấu > và < (miệng dấu mở về số lớn).', 'So hàng đơn vị trước: cho rằng 29 > 31.'],
    hoiCon: ['"Miệng cá sấu há về phía số nào?"', '"Hàng chục của hai số, số nào lớn hơn?"'],
  },
  {
    mon: 'math', khop: /phép cộng|phép trừ|mấy và mấy|bảng cộng|bảng trừ/i, chuDe: 'Cộng, trừ cơ bản',
    coDay: ['Cộng là "gộp lại", trừ là "bớt đi" — cô cho con dùng que tính, ngón tay, đồ vật trước khi tính nhẩm.', '"Mấy và mấy": tách một số thành hai phần (5 là 2 và 3).'],
    haySai: ['Đếm lại từ 1 thay vì đếm tiếp từ số lớn.', 'Nhầm dấu + và −.'],
    hoiCon: ['"Có 5 quả, thêm 3 quả nữa — gộp lại hay bớt đi?"', '"Bắt đầu đếm từ số nào thì nhanh hơn?"'],
  },
  {
    mon: 'math', khop: /số|đếm/i, chuDe: 'Đọc, viết số',
    coDay: ['Số có hai chữ số = mấy chục và mấy đơn vị (35 = 3 chục và 5 đơn vị) — cô dùng bó que tính 10.', 'Đọc đúng: 15 là "mười lăm", 25 là "hai mươi lăm", 21 là "hai mươi mốt", 24 có thể đọc "hai mươi tư".'],
    haySai: ['Viết ngược 51 thành 15.', 'Đọc "mười năm" thay vì "mười lăm".'],
    hoiCon: ['"Số này có mấy chục, mấy đơn vị?"', '"Con lấy bó que tính xếp số 35 xem?"'],
  },
  // ── Tiếng Việt ──
  {
    mon: 'language', khop: /chính tả/i, chuDe: 'Chính tả',
    coDay: [
      'Quy tắc c/k/q, g/gh, ng/ngh: viết k, gh, ngh khi đứng trước i, e, ê (kẻ, ghế, nghỉ); còn lại viết c, g, ng.',
      'Các cặp dễ lẫn (ch/tr, s/x, l/n, dấu hỏi/ngã) cô dạy nhớ theo nghĩa của từ, không có quy tắc chung.',
    ],
    haySai: ['Viết "ghà", "ngỉ", "cẻ".', 'Nghe theo giọng địa phương: "nàm" thay "làm".'],
    hoiCon: ['"Sau gh là chữ gì? i, e, ê đúng không?"', '"Từ này nghĩa là gì? Con nhớ cách viết theo nghĩa nhé."'],
  },
  {
    mon: 'language', khop: /kể chuyện/i, chuDe: 'Ôn tập và kể chuyện',
    coDay: ['Cô cho con xem tranh theo thứ tự, mỗi tranh kể 1–2 câu: ai, làm gì, ở đâu.'],
    haySai: ['Kể nhảy cóc, bỏ tranh giữa.', 'Chỉ nói từng từ, chưa thành câu.'],
    hoiCon: ['"Tranh này có ai? Bạn ấy đang làm gì?"', '"Rồi chuyện gì xảy ra tiếp?"'],
  },
  {
    mon: 'language', khop: /^(chữ|vần)|chữ cái|\bvần\b/i, chuDe: 'Âm, vần lớp 1',
    coDay: [
      'Đánh vần theo âm, không theo tên chữ: "bờ – a – ba" (không đọc "bê – a"); vần "a – nờ – an", tiếng "bờ – an – ban".',
      'Dấu thanh đặt trên (dấu nặng đặt dưới) chữ cái ghi âm chính của vần.',
      'Viết: chữ cao 2 li (a, o, n…), 5 li (b, h, l, k, g…); nối nét liền tay.',
    ],
    haySai: ['Đánh vần theo cách bố mẹ học ngày xưa ("bê – a – ba") khiến con lẫn với cách cô dạy.', 'Viết sai độ cao: b, h, l, k chỉ cao 2 li như a, o.'],
    hoiCon: ['"Vần này có mấy âm? Âm nào đứng trước?"', '"Con đọc trơn được chưa, hay đánh vần lại một lần?"'],
  },
  {
    mon: 'language', khop: /ôn tập (giữa|cuối) (học )?kì/i, chuDe: 'Ôn tập học kì',
    coDay: ['Đề kiểm tra có phần đọc thành tiếng, đọc hiểu (trả lời câu hỏi), viết chính tả và viết đoạn văn ngắn.'],
    haySai: ['Trả lời câu hỏi đọc hiểu không thành câu.', 'Đoạn văn chỉ 1–2 câu, thiếu dấu chấm.'],
    hoiCon: ['"Con trả lời đủ câu: Ai làm gì?"', '"Đoạn văn của con có mấy câu? Đủ 4–5 câu chưa?"'],
  },
  {
    mon: 'language', khop: /.*/, chuDe: 'Tập đọc và viết',
    coDay: [
      'Đọc to, rõ, ngắt hơi ở dấu phẩy, nghỉ ở dấu chấm; đọc xong trả lời câu hỏi bằng câu đầy đủ.',
      'Viết đoạn văn 3–5 câu theo gợi ý của cô, đầu câu viết hoa, cuối câu có dấu chấm.',
    ],
    haySai: ['Đọc nhanh, bỏ dấu câu, đọc sai thanh.', 'Trả lời cụt một từ.'],
    hoiCon: ['"Câu chuyện có những ai? Chuyện gì xảy ra?"', '"Con thích chi tiết nào nhất? Vì sao?"'],
  },
  // ── Tiếng Anh ──
  {
    mon: 'english', khop: /.*/, chuDe: 'Tiếng Anh tiểu học',
    coDay: ['Nghe và nói trước, chưa cần viết nhiều; cô dạy bằng tranh, bài hát, câu mẫu ngắn.', 'Học cả câu ("This is my bag."), không dịch từng từ.'],
    haySai: ['Đọc từ theo kiểu tiếng Việt.', 'Chỉ học từ rời, không nói được câu.'],
    hoiCon: ['Bấm nghe mẫu rồi nói theo cùng con — bố mẹ không cần giỏi.', 'Chỉ vào đồ vật: "What is this?" để con trả lời cả câu.'],
  },
];

/** Thẻ cho một bài. `courseType` theo API: 'math' | 'language' | 'english'. */
export function theCoDay(tenBai: string, courseType?: string | null): TheCoDay | null {
  const ten = tenBai.replace(/^Bài\s*\d+[.:]\s*/i, '').trim();
  const mon = courseType === 'math' || courseType === 'language' || courseType === 'english' ? courseType : null;
  if (!mon) return null;
  const m = MAU.find((x) => x.mon === mon && x.khop.test(ten));
  return m ? { chuDe: m.chuDe, coDay: m.coDay, haySai: m.haySai, hoiCon: m.hoiCon } : null;
}
