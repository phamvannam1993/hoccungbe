import { chon, chonNhieu, chonO, dien, dungSai, noi, xep, type Bai } from '../kieu';
import { C, chu, toLich } from '../ve';

/* Bài 35. Các ngày trong tuần — Chặng 1: tuần lễ, tờ lịch · Chặng 2: hôm qua, ngày mai, ngày kia · Chặng 3: tuần trước, tuần sau, suy luận. */

const THU = [['Thứ', 'Hai'], ['Thứ', 'Ba'], ['Thứ', 'Tư'], ['Thứ', 'Năm'], ['Thứ', 'Sáu'], ['Thứ', 'Bảy'], ['Chủ', 'nhật']];
/** Dải 7 ngày trong tuần; `to` = vị trí tô vàng. */
const tuan = (to: number[] = []) => ({
  h: 80,
  ve: THU.map(([a, b], i) => {
    const x = 7 + i * 44.5;
    const nen = to.includes(i) ? C.sun : i === 6 ? '#ffe3df' : '#fff';
    return `<rect x="${x}" y="12" width="40" height="56" rx="8" fill="${nen}" stroke="${C.ink}" stroke-width="1.8"/>` +
      chu(x + 20, 34, a, { s: 12, a: 'middle', c: C.mute }) + chu(x + 20, 56, b, { s: 15, w: 800, a: 'middle', c: i === 6 ? C.red : C.ink });
  }).join(''),
});
/** Tờ lịch "Hôm nay". */
const homNay = (thu: string, ngay: number, nhan = 'Hôm nay') => ({ h: 130, ve: toLich(110, 8, 100, thu, ngay, nhan) });

export default {
  so: 35,
  ten: 'Bài 35: Các ngày trong tuần',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Một tuần lễ có mấy ngày?', ['5 ngày', '6 ngày', '7 ngày', '10 ngày'], 2, {
      hinh: tuan(),
      giai: 'Một tuần lễ có 7 ngày: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.',
    }),
    xep(1, 'Sắp xếp các ngày theo thứ tự trong tuần.', ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'], {
      giai: 'Thứ tự trong tuần: thứ Hai, thứ Ba, thứ Tư, thứ Năm.',
    }),
    chon(1, 'Hôm nay là thứ Ba. Ngày mai là thứ mấy?', ['Thứ Hai', 'Thứ Tư', 'Thứ Năm', 'Chủ nhật'], 1, {
      hinh: homNay('Thứ Ba', 12),
      giai: 'Ngày mai là ngày ngay sau hôm nay. Sau thứ Ba là thứ Tư.',
    }),
    chon(1, 'Hôm nay là thứ Sáu. Hôm qua là thứ mấy?', ['Thứ Tư', 'Thứ Bảy', 'Thứ Sáu', 'Thứ Năm'], 3, {
      hinh: homNay('Thứ Sáu', 9),
      giai: 'Hôm qua là ngày ngay trước hôm nay. Trước thứ Sáu là thứ Năm.',
    }),
    chon(1, 'Ngày nào đứng ngay sau thứ Bảy?', ['Thứ Sáu', 'Thứ Hai', 'Chủ nhật', 'Thứ Ba'], 2, {
      hinh: tuan([5]),
      giai: 'Sau thứ Bảy là Chủ nhật.',
    }),
    dungSai(1, 'Thứ Bảy và Chủ nhật là hai ngày cuối tuần.', true, {
      hinh: tuan([5, 6]),
      giai: 'Đúng. Hai ngày cuối tuần là thứ Bảy và Chủ nhật.',
    }),
    chon(1, 'Tờ lịch cho biết hôm nay là thứ mấy?', ['Thứ Năm', 'Thứ Tư', 'Thứ Ba', 'Chủ nhật'], 0, {
      hinh: homNay('Thứ Năm', 14, 'Tháng 4'),
      giai: 'Dòng chữ dưới số ngày ghi "Thứ Năm". Hôm nay là thứ Năm, ngày 14.',
    }),
    dien(1, 'Nhìn tờ lịch: hôm nay là ngày ___.', [23], {
      hinh: homNay('Thứ Hai', 23, 'Tháng 3'),
      giai: 'Số to trên tờ lịch là số ngày: hôm nay là ngày 23.',
    }),
    chon(1, 'Bé đi học từ thứ Hai đến thứ Sáu. Mỗi tuần bé đi học mấy ngày?', ['4 ngày', '5 ngày', '6 ngày', '7 ngày'], 1, {
      hinh: tuan([0, 1, 2, 3, 4]),
      giai: 'Đếm các ngày tô vàng: thứ Hai, Ba, Tư, Năm, Sáu. Bé đi học 5 ngày.',
    }),
    noi(1, 'Nối mỗi ngày với ngày ngay sau nó.', [['Thứ Hai', 'Thứ Ba'], ['Thứ Năm', 'Thứ Sáu'], ['Chủ nhật', 'Thứ Hai tuần sau']], {
      giai: 'Sau thứ Hai là thứ Ba, sau thứ Năm là thứ Sáu, sau Chủ nhật là thứ Hai của tuần sau.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    chon(2, 'Hôm nay là thứ Tư. Ngày kia là thứ mấy?', ['Thứ Năm', 'Thứ Hai', 'Thứ Bảy', 'Thứ Sáu'], 3, {
      hinh: tuan([2]),
      giai: 'Ngày mai là thứ Năm, ngày kia (sau ngày mai) là thứ Sáu.',
    }),
    chon(2, 'Hôm nay là Chủ nhật. Ngày mai là thứ mấy?', ['Thứ Bảy', 'Chủ nhật', 'Thứ Hai', 'Thứ Ba'], 2, {
      hinh: homNay('Chủ nhật', 6),
      giai: 'Sau Chủ nhật là thứ Hai, bắt đầu một tuần mới.',
    }),
    chon(2, 'Hôm nay là thứ Hai. Hôm kia là thứ mấy?', ['Chủ nhật', 'Thứ Bảy', 'Thứ Sáu', 'Thứ Tư'], 1, {
      hinh: tuan([0]),
      giai: 'Hôm qua là Chủ nhật, hôm kia (trước hôm qua) là thứ Bảy.',
    }),
    dien(2, 'Hôm nay là thứ Ba ngày 8. Ngày mai là thứ Tư ngày ___.', [9], {
      hinh: homNay('Thứ Ba', 8),
      giai: 'Ngày mai thêm 1 ngày: 8 thêm 1 là 9. Ngày mai là thứ Tư ngày 9.',
    }),
    dien(2, 'Hôm nay là thứ Sáu ngày 20. Hôm qua là ngày ___.', [19], {
      hinh: homNay('Thứ Sáu', 20),
      giai: 'Hôm qua bớt 1 ngày: 20 bớt 1 là 19.',
    }),
    xep(2, 'Sắp xếp các ngày theo thứ tự, bắt đầu từ thứ Năm.', ['Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật', 'Thứ Hai'], {
      giai: 'Sau thứ Năm là thứ Sáu, thứ Bảy, Chủ nhật, rồi đến thứ Hai tuần sau.',
    }),
    chonNhieu(2, 'Bé học từ thứ Hai đến thứ Sáu. Chọn các ngày bé được nghỉ học.', ['Thứ Hai', 'Thứ Bảy', 'Thứ Tư', 'Chủ nhật', 'Thứ Sáu'], [1, 3], {
      giai: 'Bé nghỉ học vào hai ngày cuối tuần: thứ Bảy và Chủ nhật.',
    }),
    dungSai(2, 'Thứ Tư đứng giữa thứ Ba và thứ Năm.', true, {
      hinh: tuan([1, 2, 3]),
      giai: 'Đúng. Thứ tự là thứ Ba, thứ Tư, thứ Năm.',
    }),
    dien(2, 'Từ thứ Hai đến thứ Năm (tính cả hai ngày) có ___ ngày.', [4], {
      hinh: tuan([0, 1, 2, 3]),
      giai: 'Đếm: thứ Hai, thứ Ba, thứ Tư, thứ Năm. Có 4 ngày.',
    }),
    chon(2, 'Ngày nào đứng ngay trước thứ Hai?', ['Thứ Ba', 'Thứ Bảy', 'Thứ Sáu', 'Chủ nhật'], 3, {
      hinh: tuan([0]),
      giai: 'Trước thứ Hai là Chủ nhật của tuần trước.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    chon(3, 'Lan học vẽ vào thứ Bảy hằng tuần. Tuần này Lan học vẽ ngày 11. Tuần sau Lan học vẽ ngày mấy?', ['Ngày 12', 'Ngày 17', 'Ngày 18', 'Ngày 21'], 2, {
      giai: 'Một tuần có 7 ngày. Thứ Bảy tuần sau là 11 thêm 7: ngày 18.',
    }),
    dien(3, 'Hôm nay là thứ Năm ngày 10. Thứ Năm tuần trước là ngày ___.', [3], {
      hinh: homNay('Thứ Năm', 10),
      giai: 'Tuần trước lùi lại 7 ngày: 10 bớt 7 là 3.',
    }),
    chon(3, 'Hôm qua là thứ Hai. Ngày mai là thứ mấy?', ['Thứ Tư', 'Thứ Ba', 'Thứ Năm', 'Chủ nhật'], 0, {
      giai: 'Hôm qua là thứ Hai thì hôm nay là thứ Ba. Ngày mai là thứ Tư.',
    }),
    chon(3, 'Ngày kia là thứ Bảy. Hôm nay là thứ mấy?', ['Thứ Sáu', 'Thứ Tư', 'Thứ Hai', 'Thứ Năm'], 3, {
      giai: 'Ngày kia là thứ Bảy thì ngày mai là thứ Sáu, hôm nay là thứ Năm.',
    }),
    dien(3, 'Hôm nay là thứ Hai ngày 5. Thứ Hai tuần sau là ngày ___. Thứ Hai tuần sau nữa là ngày ___.', [12, 19], {
      hinh: homNay('Thứ Hai', 5),
      giai: 'Mỗi tuần thêm 7 ngày: 5 thêm 7 là 12, 12 thêm 7 là 19.',
    }),
    dien(3, '1 tuần lễ và 3 ngày là ___ ngày.', [10], {
      giai: '1 tuần lễ là 7 ngày. 7 ngày thêm 3 ngày là 10 ngày.',
    }),
    dungSai(3, 'Hôm nay là thứ Sáu ngày 14 thì thứ Sáu tuần trước là ngày 8.', false, {
      giai: 'Sai. Lùi lại 7 ngày: 14 bớt 7 là 7. Thứ Sáu tuần trước là ngày 7.',
    }),
    chonO(3, 'Hôm nay là thứ Tư. Chạm vào các ngày còn lại của tuần này (sau hôm nay).', ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'], [3, 4, 5, 6], {
      cot: 4,
      giai: 'Sau thứ Tư, tuần này còn thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.',
    }),
    chon(3, 'Mẹ đi công tác từ thứ Hai, đi đúng 1 tuần thì về. Mẹ về vào thứ mấy?', ['Chủ nhật', 'Thứ Ba', 'Thứ Hai', 'Thứ Bảy'], 2, {
      hinh: tuan([0]),
      giai: 'Đúng 1 tuần (7 ngày) sau thứ Hai lại là thứ Hai.',
    }),
    dien(3, 'Mỗi tuần có 2 ngày nghỉ cuối tuần. 2 tuần có ___ ngày nghỉ cuối tuần.', [4], {
      hinh: tuan([5, 6]),
      giai: 'Mỗi tuần 2 ngày, 2 tuần là 2 và 2: 4 ngày.',
    }),
  ],
} satisfies Bai;
