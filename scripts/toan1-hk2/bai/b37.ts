import { chon, chonNhieu, chonO, dien, dungSai, noi, xep, type Bai } from '../kieu';
import { anh, C, chu, dongHo, lichThang, toLich } from '../ve';

/* Bài 37. Luyện tập chung (giờ đúng, ngày trong tuần, lịch).
 * Tờ lịch "Tháng 6": ngày 1 là Chủ nhật, tháng có 30 ngày.
 *   Chủ nhật: 1, 8, 15, 22, 29 · Thứ Hai: 2, 9, 16, 23, 30 · Thứ Bảy: 7, 14, 21, 28
 */
const BAT_DAU = 6; // ngày 1 là Chủ nhật (0 = thứ Hai)
const SO_NGAY = 30;
const lich = (to: Record<number, string> = {}) => ({
  h: 182,
  ve: chu(160, 17, 'THÁNG 6', { s: 15, w: 800, a: 'middle', c: C.red }) + lichThang(20, 22, 40, 23, BAT_DAU, SO_NGAY, to),
});
const oLich = [...['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((t) => ({ tinh: t })), ...Array.from({ length: BAT_DAU }, () => ({ tinh: '' })), ...Array.from({ length: SO_NGAY }, (_, i) => i + 1)];
const viTri = (...ngay: number[]) => ngay.map((d) => 7 + BAT_DAU + d - 1);

const THU = [['Thứ', 'Hai'], ['Thứ', 'Ba'], ['Thứ', 'Tư'], ['Thứ', 'Năm'], ['Thứ', 'Sáu'], ['Thứ', 'Bảy'], ['Chủ', 'nhật']];
const tuan = (to: number[] = []) => ({
  h: 80,
  ve: THU.map(([a, b], i) => {
    const x = 7 + i * 44.5;
    const nen = to.includes(i) ? C.sun : i === 6 ? '#ffe3df' : '#fff';
    return `<rect x="${x}" y="12" width="40" height="56" rx="8" fill="${nen}" stroke="${C.ink}" stroke-width="1.8"/>` +
      chu(x + 20, 34, a, { s: 12, a: 'middle', c: C.mute }) + chu(x + 20, 56, b, { s: 15, w: 800, a: 'middle', c: i === 6 ? C.red : C.ink });
  }).join(''),
});
const motDH = (g: number) => ({ h: 150, ve: dongHo(160, 75, 68, g) });
const dh = (g: number) => ({ w: 120, h: 120, ve: dongHo(60, 60, 54, g) });
const haiDH = (g1: number, g2: number, l1 = '', l2 = '') => ({
  h: 160,
  ve: dongHo(85, 70, 56, g1) + dongHo(235, 70, 56, g2) + chu(85, 152, l1, { s: 14, a: 'middle', c: C.mute }) + chu(235, 152, l2, { s: 14, a: 'middle', c: C.mute }),
});

export default {
  so: 37,
  ten: 'Bài 37: Luyện tập chung',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Đồng hồ chỉ mấy giờ?', ['10 giờ', '12 giờ', '1 giờ', '2 giờ'], 3, {
      hinh: motDH(2),
      giai: 'Kim dài chỉ số 12, kim ngắn chỉ số 2: 2 giờ.',
    }),
    dien(1, 'Đồng hồ chỉ ___ giờ.', [12], {
      hinh: motDH(12),
      giai: 'Hai kim cùng chỉ số 12: đồng hồ chỉ 12 giờ.',
    }),
    chon(1, 'Đồng hồ nào chỉ 5 giờ?', ['', '', '', ''], 2, {
      giai: '5 giờ: kim ngắn chỉ số 5, kim dài chỉ số 12.',
    }, [dh(7), dh(11), dh(5), dh(1)]),
    chon(1, 'Hôm nay là thứ Năm. Ngày mai là thứ mấy?', ['Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], 2, {
      hinh: { h: 130, ve: toLich(110, 8, 100, 'Thứ Năm', 7, 'Hôm nay') },
      giai: 'Sau thứ Năm là thứ Sáu.',
    }),
    dien(1, 'Nhìn tờ lịch: hôm nay là ngày ___.', [30], {
      hinh: { h: 130, ve: toLich(110, 8, 100, 'Chủ nhật', 30, 'Tháng 11') },
      giai: 'Số to trên tờ lịch là ngày: hôm nay là ngày 30.',
    }),
    noi(1, 'Nối mỗi đồng hồ với giờ đúng.', [['A', '10 giờ'], ['B', '4 giờ'], ['C', '8 giờ']], {
      giai: 'Nhìn kim ngắn: A chỉ 10 giờ, B chỉ 4 giờ, C chỉ 8 giờ.',
    }, [dh(10), dh(4), dh(8)]),
    dungSai(1, 'Một tuần lễ có 7 ngày.', true, {
      hinh: tuan(),
      giai: 'Đúng. Một tuần lễ có 7 ngày, từ thứ Hai đến Chủ nhật.',
    }),
    xep(1, 'Sắp xếp các ngày theo thứ tự, bắt đầu từ thứ Sáu.', ['Thứ Sáu', 'Thứ Bảy', 'Chủ nhật', 'Thứ Hai'], {
      giai: 'Sau thứ Sáu là thứ Bảy, Chủ nhật, rồi đến thứ Hai.',
    }),
    chon(1, 'Kim ngắn chỉ số 6, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?', ['12 giờ', '6 giờ', '3 giờ', '9 giờ'], 1, {
      giai: 'Kim dài chỉ 12 là giờ đúng; kim ngắn chỉ số 6: 6 giờ.',
    }),
    dien(1, 'Cả nhà ăn tối lúc ___ giờ.', [7], {
      hinh: { h: 150, ve: anh('bowl', 18, 30, 110) + dongHo(232, 75, 66, 7) },
      giai: 'Kim ngắn chỉ số 7, kim dài chỉ số 12: cả nhà ăn tối lúc 7 giờ.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    chon(2, 'Hôm nay là thứ Bảy. Ngày kia là thứ mấy?', ['Chủ nhật', 'Thứ Ba', 'Thứ Hai', 'Thứ Sáu'], 2, {
      hinh: tuan([5]),
      giai: 'Ngày mai là Chủ nhật, ngày kia là thứ Hai.',
    }),
    dien(2, 'Hai đồng hồ chỉ giờ phim hoạt hình bắt đầu và kết thúc. Phim chiếu trong ___ giờ.', [2], {
      hinh: haiDH(3, 5, 'Bắt đầu', 'Kết thúc'),
      giai: 'Từ 3 giờ đến 5 giờ: 4 giờ, 5 giờ. Phim chiếu 2 giờ.',
    }),
    chon(2, 'Nhìn tờ lịch tháng 6. Ngày 1 là thứ mấy?', ['Thứ Hai', 'Thứ Ba', 'Thứ Bảy', 'Chủ nhật'], 3, {
      hinh: lich({ 1: C.sun }),
      giai: 'Ngày 1 nằm ở cột CN: Chủ nhật.',
    }),
    dien(2, 'Ngày 16 tháng 6 là thứ Hai. Thứ Hai ngay trước đó là ngày ___.', [9], {
      hinh: lich({ 16: C.sun }),
      giai: 'Lùi 1 tuần (7 ngày): 16 bớt 7 là 9.',
    }),
    chonO(2, 'Chạm vào tất cả các ngày thứ Bảy trong tháng 6.', oLich, viTri(7, 14, 21, 28), {
      cot: 7,
      giai: 'Các ngày ở cột T7: 7, 14, 21, 28.',
    }),
    dien(2, 'Hôm nay là ngày 21. Còn ___ ngày nữa là đến ngày 30.', [9], {
      hinh: lich({ 21: C.sky, 30: C.sun }),
      giai: 'Đếm tiếp từ 21 đến 30: 22, 23, …, 30 là 9 ngày (30 bớt 21 là 9).',
    }),
    chon(2, 'Bé đi ngủ lúc 9 giờ tối và ngủ dậy lúc 6 giờ sáng. Đồng hồ nào chỉ giờ bé ngủ dậy?', ['', '', '', ''], 1, {
      giai: '6 giờ: kim ngắn chỉ số 6, kim dài chỉ số 12.',
    }, [dh(9), dh(6), dh(3), dh(12)]),
    dungSai(2, 'Lúc 3 giờ, kim ngắn chỉ vào số 12.', false, {
      hinh: motDH(3),
      giai: 'Sai. Lúc 3 giờ kim ngắn chỉ số 3, kim dài mới chỉ số 12.',
    }),
    chonNhieu(2, 'Chọn các câu nói đúng về một tuần lễ.', ['Một tuần có 7 ngày', 'Sau thứ Bảy là Chủ nhật', 'Chủ nhật đứng ngay trước thứ Bảy', 'Một tuần có 2 ngày thứ Hai'], [0, 1], {
      giai: 'Một tuần có 7 ngày; sau thứ Bảy là Chủ nhật. Chủ nhật đứng sau thứ Bảy, và mỗi tuần chỉ có 1 ngày thứ Hai.',
    }),
    dien(2, '2 tuần lễ có ___ ngày.', [14], {
      hinh: tuan(),
      giai: 'Mỗi tuần 7 ngày. 7 ngày và 7 ngày là 14 ngày.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    chon(3, 'Hôm qua là thứ Năm. Ngày kia là thứ mấy?', ['Thứ Sáu', 'Thứ Bảy', 'Chủ nhật', 'Thứ Hai'], 2, {
      giai: 'Hôm qua là thứ Năm thì hôm nay là thứ Sáu, ngày mai là thứ Bảy, ngày kia là Chủ nhật.',
    }),
    dien(3, 'Hôm nay là thứ Tư ngày 10. Thứ Tư tuần sau là ngày ___. Thứ Tư tuần trước là ngày ___.', [17, 3], {
      hinh: { h: 130, ve: toLich(110, 8, 100, 'Thứ Tư', 10, 'Hôm nay') },
      giai: 'Tuần sau thêm 7: 10 thêm 7 là 17. Tuần trước bớt 7: 10 bớt 7 là 3.',
    }),
    chon(3, 'Đồng hồ đang chỉ như hình. 3 giờ nữa đồng hồ chỉ mấy giờ?', ['9 giờ', '10 giờ', '4 giờ', '11 giờ'], 1, {
      hinh: motDH(7),
      giai: 'Đồng hồ chỉ 7 giờ. Đếm thêm 3 giờ: 8 giờ, 9 giờ, 10 giờ.',
    }),
    dien(3, 'Lớp vẽ học từ 8 giờ đến 10 giờ sáng. Lớp múa học từ 2 giờ đến 5 giờ chiều. Lớp múa học lâu hơn lớp vẽ ___ giờ.', [1], {
      giai: 'Lớp vẽ học 2 giờ, lớp múa học 3 giờ. 3 giờ hơn 2 giờ là 1 giờ.',
    }),
    chon(3, 'Nhìn tờ lịch tháng 6. Ngày 30 là thứ mấy?', ['Thứ Hai', 'Chủ nhật', 'Thứ Ba', 'Thứ Bảy'], 0, {
      hinh: lich({ 30: C.sun }),
      giai: 'Ngày 30 nằm ở cột T2: thứ Hai.',
    }),
    dien(3, 'Tháng 6 có ___ ngày Chủ nhật.', [5], {
      hinh: lich(),
      giai: 'Cột CN có các ngày 1, 8, 15, 22, 29: 5 ngày Chủ nhật.',
    }),
    dungSai(3, 'Nếu hôm nay là Chủ nhật thì 7 ngày nữa cũng là Chủ nhật.', true, {
      hinh: tuan([6]),
      giai: 'Đúng. 7 ngày là đúng 1 tuần, nên lại là Chủ nhật.',
    }),
    chon(3, 'Mỗi ngày Nam đọc sách 1 giờ. Từ thứ Hai đến thứ Sáu, Nam đọc sách tất cả mấy giờ?', ['1 giờ', '5 giờ', '6 giờ', '7 giờ'], 1, {
      hinh: tuan([0, 1, 2, 3, 4]),
      giai: 'Từ thứ Hai đến thứ Sáu là 5 ngày, mỗi ngày 1 giờ: 5 giờ.',
    }),
    dien(3, 'Cả nhà bắt đầu chơi ở công viên lúc đồng hồ chỉ như hình và chơi trong 2 giờ. Cả nhà chơi xong lúc ___ giờ.', [10], {
      hinh: motDH(8),
      giai: 'Đồng hồ chỉ 8 giờ. Đếm thêm 2 giờ: 9 giờ, 10 giờ. Cả nhà chơi xong lúc 10 giờ.',
    }),
    chonNhieu(3, 'Chọn các ngày nằm giữa thứ Ba và thứ Bảy.', ['Thứ Tư', 'Thứ Hai', 'Thứ Năm', 'Thứ Sáu', 'Chủ nhật'], [0, 2, 3], {
      giai: 'Giữa thứ Ba và thứ Bảy có thứ Tư, thứ Năm, thứ Sáu.',
    }),
  ],
} satisfies Bai;
