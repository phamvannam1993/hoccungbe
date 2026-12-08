/**
 * Kịch bản "5 phút chơi cùng con" — bố mẹ đọc và làm theo, không cần giỏi môn đó.
 * Mỗi trò có câu mẫu để bấm nghe cách đọc (tiếng Anh), và mẹo "nếu con quên" để không nói đáp án ngay.
 */

export type Mon = 'toan' | 'tv' | 'ta';
export type Buoc = { text: string; nghe?: { text: string; lang: 'en' | 'vi' } };
export type TroChoi = {
  ma: string;
  mon: Mon;
  muc: 1 | 2 | 3; // 1 dễ (lớp 1) · 2 vừa · 3 khó hơn (lớp 3+)
  ten: string;
  phut: number;
  buoc: Buoc[];
  neuQuen: string;
  viSao: string;
};

export const TEN_MON: Record<Mon, string> = { toan: 'Toán', tv: 'Tiếng Việt', ta: 'Tiếng Anh' };

export const TRO_CHOI: TroChoi[] = [
  // ── Tiếng Anh ──
  {
    ma: 'ta-di-cho', mon: 'ta', muc: 1, ten: 'Đi chợ tiếng Anh', phut: 5,
    buoc: [
      { text: 'Bày 3 đồ trong bếp: quả táo, quả chuối, cái cốc.' },
      { text: 'Bố mẹ nói: "Give me an apple, please." Con đưa đúng đồ.', nghe: { text: 'Give me an apple, please.', lang: 'en' } },
      { text: 'Đổi vai: con làm người bán, bố mẹ làm người mua.' },
    ],
    neuQuen: 'Chỉ vào đồ vật, nói chậm từ đầu "ap…" để con nói tiếp. Đừng nói đáp án ngay.',
    viSao: 'Dùng từ vựng trong việc thật giúp con nhớ lâu hơn học thuộc.',
  },
  {
    ma: 'ta-mau-sac', mon: 'ta', muc: 1, ten: 'Săn màu trong nhà', phut: 5,
    buoc: [
      { text: 'Bố mẹ nói một màu, con chạy đi chạm vào đồ có màu đó.', nghe: { text: 'Find something red!', lang: 'en' } },
      { text: 'Đổi lượt: con nói màu, bố mẹ đi tìm.' },
      { text: 'Đếm xem ai tìm được nhiều đồ hơn trong 5 phút.' },
    ],
    neuQuen: 'Chỉ vào một đồ đúng màu và hỏi "Is it red?" để con gật/lắc.',
    viSao: 'Vận động kèm từ mới giúp bé nhỏ nhớ nhanh hơn ngồi một chỗ.',
  },
  {
    ma: 'ta-simon', mon: 'ta', muc: 2, ten: 'Hổ Con bảo', phut: 5,
    buoc: [
      { text: 'Bố mẹ ra lệnh bắt đầu bằng "Tiger says": "Tiger says touch your nose."', nghe: { text: 'Tiger says, touch your nose.', lang: 'en' } },
      { text: 'Có "Tiger says" thì con làm theo; không có thì con đứng yên.' },
      { text: 'Dùng các từ: nose, ears, eyes, head, hands, jump, sit down.', nghe: { text: 'nose, ears, eyes, head, hands, jump, sit down', lang: 'en' } },
    ],
    neuQuen: 'Làm mẫu động tác thật chậm và nói lại từ đó hai lần.',
    viSao: 'Nghe hiểu mệnh lệnh ngắn là kỹ năng nghe IOE hay hỏi.',
  },
  {
    ma: 'ta-hoi-dap', mon: 'ta', muc: 3, ten: 'Phỏng vấn bố mẹ', phut: 5,
    buoc: [
      { text: 'Con làm phóng viên, hỏi bố mẹ 3 câu.', nghe: { text: 'What is your name? How old are you? What is your favourite food?', lang: 'en' } },
      { text: 'Bố mẹ trả lời ngắn bằng tiếng Anh (đọc được thì đọc, không thì bấm nghe).' },
      { text: 'Đổi vai: bố mẹ phỏng vấn con.' },
    ],
    neuQuen: 'Nói nửa câu đầu "My name is…" và chờ con nói tiếp.',
    viSao: 'Hỏi – đáp cả câu giúp con dám nói, không chỉ biết từ rời.',
  },
  // ── Toán ──
  {
    ma: 'toan-dem-bep', mon: 'toan', muc: 1, ten: 'Đếm đồ trong bếp', phut: 5,
    buoc: [
      { text: 'Đặt lên bàn 2 nhóm đồ (VD: 3 thìa và 4 đũa).' },
      { text: 'Hỏi: "Có tất cả bao nhiêu cái?" Để con đếm bằng tay.' },
      { text: 'Cất bớt 2 cái, hỏi "Còn lại mấy cái?"' },
    ],
    neuQuen: 'Cho con chạm vào từng cái khi đếm, không đếm hộ.',
    viSao: 'Cộng trừ bằng đồ vật thật là nền cho cộng trừ trên giấy.',
  },
  {
    ma: 'toan-di-cho', mon: 'toan', muc: 2, ten: 'Bán hàng có nhớ', phut: 5,
    buoc: [
      { text: 'Viết giá lên giấy: kẹo 8 nghìn, bánh 5 nghìn, sữa 7 nghìn.' },
      { text: 'Bố mẹ mua 2 món, con tính tổng tiền.' },
      { text: 'Bố mẹ đưa 20 nghìn, con tính tiền thừa.' },
    ],
    neuQuen: 'Gợi ý: "8 thêm 2 là 10, còn mấy nữa?" — tách để tròn chục.',
    viSao: 'Cộng qua 10 (có nhớ) là chỗ bé lớp 1–2 hay sai nhất.',
  },
  {
    ma: 'toan-cuu-chuong', mon: 'toan', muc: 3, ten: 'Bóng bàn cửu chương', phut: 5,
    buoc: [
      { text: 'Bố mẹ nói một phép nhân ("3 nhân 4"), con trả lời thật nhanh.' },
      { text: 'Đúng thì con được hỏi lại bố mẹ một phép.' },
      { text: 'Ai trả lời đúng 5 lần liền thắng.' },
    ],
    neuQuen: 'Hỏi phép gần đó con đã biết: "3 nhân 3 bằng 9, thêm một 3 nữa?"',
    viSao: 'Thuộc cửu chương nhanh giúp bé làm toán có lời văn nhẹ hơn nhiều.',
  },
  {
    ma: 'toan-dong-ho', mon: 'toan', muc: 2, ten: 'Mấy giờ rồi?', phut: 5,
    buoc: [
      { text: 'Cầm đồng hồ thật (hoặc vẽ ra giấy), quay kim chỉ giờ đúng.' },
      { text: 'Hỏi: "Mấy giờ rồi? Lúc này nhà mình thường làm gì?"' },
      { text: 'Đổi vai: con quay kim, bố mẹ đọc giờ (thỉnh thoảng cố tình đọc sai để con sửa).' },
    ],
    neuQuen: 'Chỉ kim ngắn trước: "Kim ngắn chỉ số mấy?"',
    viSao: 'Xem giờ gắn với việc hằng ngày dễ nhớ hơn bài tập.',
  },
  // ── Tiếng Việt ──
  {
    ma: 'tv-noi-tu', mon: 'tv', muc: 1, ten: 'Nối đuôi tiếng', phut: 5,
    buoc: [
      { text: 'Bố mẹ nói một từ hai tiếng, ví dụ "con mèo".' },
      { text: 'Con nói từ mới bắt đầu bằng tiếng cuối: "mèo con", "con cá"…' },
      { text: 'Ai không nghĩ ra trong 5 giây thì đổi lượt.' },
    ],
    neuQuen: 'Gợi ý một đồ vật trong nhà có tiếng đó.',
    viSao: 'Chơi với tiếng giúp con đọc trơn và có thêm từ.',
  },
  {
    ma: 'tv-ch-tr', mon: 'tv', muc: 2, ten: 'Đội ch, đội tr', phut: 5,
    buoc: [
      { text: 'Bố mẹ đọc từ: chăm chỉ, trăng tròn, chú chó, trái cây, che ô, trong veo.' },
      { text: 'Con giơ tay trái nếu là "ch", tay phải nếu là "tr".' },
      { text: 'Con viết 2 từ khó nhất ra giấy.' },
    ],
    neuQuen: 'Đọc chậm và tách: "tr… ăng". Không nói luôn là ch hay tr.',
    viSao: 'Phân biệt ch/tr là lỗi chính tả hay gặp ở lớp 2–3.',
  },
  {
    ma: 'tv-ke-chuyen', mon: 'tv', muc: 2, ten: 'Kể tiếp câu chuyện', phut: 5,
    buoc: [
      { text: 'Bố mẹ mở đầu: "Ngày xưa có một chú hổ con rất thích đọc sách…"' },
      { text: 'Mỗi người nói thêm một câu, lần lượt.' },
      { text: 'Sau 5 phút, con đặt tên cho câu chuyện.' },
    ],
    neuQuen: 'Hỏi gợi: "Rồi chú hổ gặp ai?"',
    viSao: 'Kể chuyện nối tiếp luyện nói thành câu — nền cho tập làm văn.',
  },
  {
    ma: 'tv-tu-trai-nghia', mon: 'tv', muc: 3, ten: 'Từ trái nghĩa nhanh tay', phut: 5,
    buoc: [
      { text: 'Bố mẹ nói một từ: cao, nóng, nhanh, vui, sạch, mở…' },
      { text: 'Con nói từ trái nghĩa và làm động tác minh hoạ.' },
      { text: 'Đổi lượt, con ra đề cho bố mẹ.' },
    ],
    neuQuen: 'Làm động tác của từ gốc, hỏi "Ngược lại thì sao?"',
    viSao: 'Dạng "từ trái nghĩa" có trong đề Trạng Nguyên Tiếng Việt.',
  },
];

/**
 * Chọn trò tối nay:
 *  - môn: môn yếu nhất (theo mức thành thạo), mặc định Tiếng Anh;
 *  - mức: theo lớp, rồi chỉnh theo phản hồi lần trước cùng môn (tốt → +1, hơi khó → −1);
 *  - tránh trò đã chơi 7 lần gần nhất.
 */
export function chonTroChoi(opt: { monYeu?: Mon; lop?: number; lichSu?: { ma: string; diem: number }[] }): TroChoi {
  const mon = opt.monYeu ?? 'ta';
  let muc = Math.max(1, Math.min(3, opt.lop && opt.lop >= 3 ? 3 : opt.lop === 2 ? 2 : 1));
  const lichSu = opt.lichSu ?? [];
  const truoc = lichSu.find((x) => TRO_CHOI.find((t) => t.ma === x.ma)?.mon === mon);
  if (truoc?.diem === 1) muc = Math.min(3, muc + 1);
  if (truoc?.diem === 2) muc = Math.max(1, muc - 1);
  const ganDay = new Set(lichSu.slice(0, 7).map((x) => x.ma));
  const cungMon = TRO_CHOI.filter((t) => t.mon === mon);
  const uuTien = [
    ...cungMon.filter((t) => t.muc === muc && !ganDay.has(t.ma)),
    ...cungMon.filter((t) => !ganDay.has(t.ma)).sort((a, b) => Math.abs(a.muc - muc) - Math.abs(b.muc - muc)),
    ...TRO_CHOI.filter((t) => !ganDay.has(t.ma)),
    ...cungMon,
  ];
  return uuTien[0];
}

/** Đổi môn trong dữ liệu mức thành thạo ('math' | 'language' | 'english') sang môn của trò chơi. */
export function monTuSubject(s?: string): Mon | undefined {
  return s === 'math' ? 'toan' : s === 'language' ? 'tv' : s === 'english' ? 'ta' : undefined;
}
