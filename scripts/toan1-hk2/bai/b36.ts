import { chon, dien, dungSai, chonO, noi, xep, type Bai } from '../kieu';
import { C, chu, dongHo, lichThang, toLich } from '../ve';

/* Bài 36. Thực hành xem lịch và giờ — dùng chung tờ lịch "Tháng 5": ngày 1 là thứ Tư, tháng có 31 ngày.
 *   Thứ Hai: 6, 13, 20, 27 · Thứ Năm: 2, 9, 16, 23, 30 · Thứ Sáu: 3, 10, 17, 24, 31
 *   Thứ Bảy: 4, 11, 18, 25 · Chủ nhật: 5, 12, 19, 26
 */
const BAT_DAU = 2; // ngày 1 là thứ Tư (0 = thứ Hai)
const SO_NGAY = 31;

/** Lịch tháng 5; `to` = ngày cần tô (màu). */
const lich = (to: Record<number, string> = {}) => ({
  h: 172,
  ve: chu(160, 17, 'THÁNG 5', { s: 15, w: 800, a: 'middle', c: C.red }) + lichThang(20, 22, 40, 24, BAT_DAU, SO_NGAY, to),
});
/** Ô cho câu chạm ngày trên lịch: hàng tên thứ, ô trống trước ngày 1, rồi các ngày. */
const oLich = [...['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((t) => ({ tinh: t })), ...Array.from({ length: BAT_DAU }, () => ({ tinh: '' })), ...Array.from({ length: SO_NGAY }, (_, i) => i + 1)];
const viTri = (...ngay: number[]) => ngay.map((d) => 7 + BAT_DAU + d - 1);

const motDH = (g: number) => ({ h: 150, ve: dongHo(160, 75, 68, g) });
const dh = (g: number) => ({ w: 120, h: 120, ve: dongHo(60, 60, 54, g) });
const haiDH = (g1: number, g2: number, l1 = '', l2 = '') => ({
  h: 160,
  ve: dongHo(85, 70, 56, g1) + dongHo(235, 70, 56, g2) + chu(85, 152, l1, { s: 14, a: 'middle', c: C.mute }) + chu(235, 152, l2, { s: 14, a: 'middle', c: C.mute }),
});

export default {
  so: 36,
  ten: 'Bài 36: Thực hành xem lịch và giờ',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Nhìn tờ lịch tháng 5. Ngày 1 là thứ mấy?', ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Chủ nhật'], 2, {
      hinh: lich({ 1: C.sun }),
      giai: 'Ngày 1 nằm ở cột T4, tức là thứ Tư.',
    }),
    dien(1, 'Nhìn tờ lịch: tháng 5 có ___ ngày.', [31], {
      hinh: lich(),
      giai: 'Ngày cuối cùng trên lịch là ngày 31, nên tháng 5 có 31 ngày.',
    }),
    chon(1, 'Ngày 12 tháng 5 là thứ mấy?', ['Thứ Bảy', 'Thứ Hai', 'Thứ Năm', 'Chủ nhật'], 3, {
      hinh: lich({ 12: C.sun }),
      giai: 'Ngày 12 nằm ở cột CN, tức là Chủ nhật.',
    }),
    chon(1, 'Đồng hồ chỉ mấy giờ?', ['8 giờ', '4 giờ', '12 giờ', '5 giờ'], 1, {
      hinh: motDH(4),
      giai: 'Kim dài chỉ số 12, kim ngắn chỉ số 4: 4 giờ.',
    }),
    dien(1, 'Thứ Hai đầu tiên của tháng 5 là ngày ___.', [6], {
      hinh: lich(),
      giai: 'Nhìn cột T2, ngày đầu tiên là ngày 6.',
    }),
    chonO(1, 'Chạm vào tất cả các ngày Chủ nhật trong tháng 5.', oLich, viTri(5, 12, 19, 26), {
      cot: 7,
      giai: 'Các ngày ở cột CN: 5, 12, 19, 26.',
    }),
    dungSai(1, 'Ngày 20 tháng 5 là thứ Hai.', true, {
      hinh: lich({ 20: C.sun }),
      giai: 'Đúng. Ngày 20 nằm ở cột T2.',
    }),
    chon(1, 'Tờ lịch cho biết hôm nay. Ngày mai là ngày mấy?', ['Ngày 17', 'Ngày 18', 'Ngày 19', 'Ngày 20'], 2, {
      hinh: { h: 130, ve: toLich(110, 8, 100, 'Thứ Bảy', 18, 'Tháng 5') },
      giai: 'Hôm nay là thứ Bảy ngày 18. Ngày mai là Chủ nhật ngày 19.',
    }),
    noi(1, 'Nối mỗi đồng hồ với giờ đúng.', [['A', '3 giờ'], ['B', '9 giờ'], ['C', '12 giờ']], {
      giai: 'Nhìn kim ngắn: A chỉ 3 giờ, B chỉ 9 giờ, C chỉ 12 giờ.',
    }, [dh(3), dh(9), dh(12)]),
    dien(1, 'Tháng 5 có ___ ngày thứ Bảy.', [4], {
      hinh: lich(),
      giai: 'Cột T7 có các ngày 4, 11, 18, 25: có 4 ngày thứ Bảy.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    dien(2, 'Ngày 9 tháng 5 là thứ Năm. Thứ Năm tuần sau là ngày ___.', [16], {
      hinh: lich({ 9: C.sun }),
      giai: 'Tuần sau thêm 7 ngày: 9 thêm 7 là 16.',
    }),
    chon(2, 'Sinh nhật Mai là ngày tô vàng trên lịch. Sinh nhật Mai vào thứ mấy?', ['Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], 1, {
      hinh: lich({ 23: C.sun }),
      giai: 'Ngày tô vàng là ngày 23, nằm ở cột T5: thứ Năm.',
    }),
    dien(2, 'Từ ngày 10 đến ngày 14 tháng 5 (tính cả hai ngày) có ___ ngày.', [5], {
      hinh: lich({ 10: C.sky, 11: C.sky, 12: C.sky, 13: C.sky, 14: C.sky }),
      giai: 'Đếm: 10, 11, 12, 13, 14. Có 5 ngày.',
    }),
    chon(2, 'Hôm nay là ngày 15 tháng 5. Đúng một tuần nữa là ngày mấy?', ['Ngày 8', 'Ngày 16', 'Ngày 21', 'Ngày 22'], 3, {
      hinh: lich({ 15: C.sun }),
      giai: 'Một tuần là 7 ngày: 15 thêm 7 là 22.',
    }),
    chonO(2, 'Chạm vào tất cả các ngày thứ Sáu trong tháng 5.', oLich, viTri(3, 10, 17, 24, 31), {
      cot: 7,
      giai: 'Các ngày ở cột T6: 3, 10, 17, 24, 31.',
    }),
    dien(2, 'Buổi sáng bé đến trường lúc ___ giờ và tan học lúc ___ giờ.', [7, 11], {
      hinh: haiDH(7, 11, 'Đến trường', 'Tan học'),
      giai: 'Đồng hồ thứ nhất chỉ 7 giờ, đồng hồ thứ hai chỉ 11 giờ.',
    }),
    chon(2, 'Trận bóng đá diễn ra Chủ nhật ngày 19, lúc 4 giờ chiều. Đồng hồ nào chỉ giờ trận bóng?', ['', '', '', ''], 2, {
      giai: '4 giờ: kim ngắn chỉ số 4, kim dài chỉ số 12.',
    }, [dh(8), dh(2), dh(4), dh(12)]),
    dungSai(2, 'Tháng 5 có 5 ngày thứ Năm.', true, {
      hinh: lich({ 2: C.sky, 9: C.sky, 16: C.sky, 23: C.sky, 30: C.sky }),
      giai: 'Đúng. Cột T5 có các ngày 2, 9, 16, 23, 30: 5 ngày.',
    }),
    chon(2, 'Ngày 31 tháng 5 là thứ mấy?', ['Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'], 1, {
      hinh: lich({ 31: C.sun }),
      giai: 'Ngày 31 nằm ở cột T6: thứ Sáu.',
    }),
    xep(2, 'Sắp xếp các ngày theo thứ tự trong tháng.', ['ngày 3', 'ngày 9', 'ngày 15', 'ngày 28'], {
      giai: 'Ngày có số nhỏ hơn đến trước: 3, 9, 15, 28.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dien(3, 'Bé được nghỉ thứ Bảy và Chủ nhật. Trong tháng 5, bé được nghỉ ___ ngày.', [8], {
      hinh: lich(),
      giai: 'Có 4 ngày thứ Bảy (4, 11, 18, 25) và 4 ngày Chủ nhật (5, 12, 19, 26): 4 và 4 là 8 ngày.',
    }),
    chon(3, 'Ngày 31 tháng 5 là thứ Sáu. Ngày 1 tháng 6 là thứ mấy?', ['Thứ Sáu', 'Chủ nhật', 'Thứ Hai', 'Thứ Bảy'], 3, {
      hinh: lich({ 31: C.sun }),
      giai: 'Ngày 1 tháng 6 là ngày ngay sau ngày 31 tháng 5. Sau thứ Sáu là thứ Bảy.',
    }),
    dien(3, 'Hôm nay là thứ Hai ngày 13. Còn ___ ngày nữa là đến Chủ nhật ngày 19.', [6], {
      hinh: lich({ 13: C.sky, 19: C.sun }),
      giai: 'Đếm tiếp từ 13: 14, 15, 16, 17, 18, 19. Còn 6 ngày.',
    }),
    chon(3, 'Nam đi tham quan 3 ngày, bắt đầu từ thứ Năm ngày 16. Ngày cuối cùng của chuyến đi là thứ mấy?', ['Thứ Bảy', 'Thứ Sáu', 'Chủ nhật', 'Thứ Năm'], 0, {
      hinh: lich({ 16: C.sky, 17: C.sky, 18: C.sky }),
      giai: 'Ba ngày là thứ Năm 16, thứ Sáu 17, thứ Bảy 18. Ngày cuối là thứ Bảy.',
    }),
    dien(3, 'Ngày 26 tháng 5 là Chủ nhật. Chủ nhật ngay trước đó là ngày ___.', [19], {
      hinh: lich({ 26: C.sun }),
      giai: 'Lùi lại 1 tuần (7 ngày): 26 bớt 7 là 19.',
    }),
    chon(3, 'Bé tập bơi lúc 5 giờ chiều và tập trong 1 giờ. Bé tập xong lúc mấy giờ?', ['4 giờ chiều', '5 giờ chiều', '6 giờ chiều', '7 giờ chiều'], 2, {
      hinh: motDH(5),
      giai: 'Bắt đầu lúc 5 giờ, thêm 1 giờ là 6 giờ chiều.',
    }),
    dien(3, 'Thứ Hai cuối cùng của tháng 5 là ngày ___.', [27], {
      hinh: lich(),
      giai: 'Cột T2 có 6, 13, 20, 27. Ngày cuối cùng là 27.',
    }),
    chonO(3, 'Bé học đàn vào thứ Ba và thứ Năm. Chạm vào các ngày bé học đàn trong tuần có ngày 15.', oLich, viTri(14, 16), {
      cot: 7,
      giai: 'Tuần có ngày 15 bắt đầu từ thứ Hai ngày 13. Thứ Ba là ngày 14, thứ Năm là ngày 16.',
    }),
    dungSai(3, 'Từ ngày 1 đến ngày 7 của một tháng luôn có đủ cả 7 thứ trong tuần.', true, {
      hinh: lich({ 1: C.sky, 2: C.sky, 3: C.sky, 4: C.sky, 5: C.sky, 6: C.sky, 7: C.sky }),
      giai: 'Đúng. 7 ngày liền nhau là đủ một tuần, mỗi thứ có một ngày.',
    }),
    dien(3, 'Đồng hồ chỉ ___ giờ sáng. Còn ___ giờ nữa là 12 giờ trưa.', [9, 3], {
      hinh: motDH(9),
      giai: 'Đồng hồ chỉ 9 giờ. Đếm tiếp: 10, 11, 12. Còn 3 giờ nữa là 12 giờ trưa.',
    }),
  ],
} satisfies Bai;
