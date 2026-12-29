import { chon, chonCanh, dien, dienHinh, dungSai, noi, xep, type Bai } from '../kieu';
import { C, chu, muiTen, toLich } from '../ve';
import { dongO, gop, toO, voiDap, type VeO } from './_cong-tru';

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
/** Khung từng ô ngày trên dải tuần (để chạm). */
const oTuan = THU.map(([a, b], i) => ({ x: 7 + i * 44.5, y: 12, w: 40, h: 56, t: `${a} ${b}` }));
/** Hai tờ lịch cạnh nhau, mũi tên từ trái sang phải (thời gian trôi). */
const haiTo = (trai: VeO | string, phai: VeO | string) => gop(trai, muiTen(138, 66, 182, 66), phai);
/** Hai dải tuần (mỗi dải 7 ô nhỏ), ô điền bên phải. */
const haiTuan = (to: number[], nhan: string): VeO => {
  const ten = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const ve = [10, 64].map((y) => ten.map((t, i) => `<rect x="${10 + i * 33}" y="${y}" width="30" height="44" rx="6" fill="${to.includes(i) ? C.sun : '#fff'}" stroke="${C.ink}" stroke-width="1.6"/>` +
    chu(25 + i * 33, y + 27, t, { s: 13, a: 'middle', c: i === 6 ? C.red : C.ink })).join('')).join('') +
    chu(126, 124, 'Tuần 1 ở trên, tuần 2 ở dưới', { s: 12, a: 'middle', c: C.mute });
  const k = { x: 254, y: 38, w: 56, h: 46 };
  return { ve: ve + `<rect x="${k.x}" y="${k.y}" width="56" height="46" rx="9" fill="#fff" stroke="${C.blue}" stroke-width="2.2" stroke-dasharray="5 4"/>` + chu(282, 104, nhan, { s: 13, a: 'middle', c: C.mute }), o: [k] };
};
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
    chonCanh(1, 'Thứ Bảy được tô vàng. Chạm vào ngày đứng ngay sau thứ Bảy.', tuan([5]), oTuan, [6], {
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
    ((v) => dienHinh(1, 'Nhìn tờ lịch rồi điền số ngày của hôm nay.', { h: 132, ve: v.ve }, voiDap(v, 23), {
      giai: 'Số to trên tờ lịch là số ngày: hôm nay là ngày 23.',
    }))(gop(toLich(36, 8, 100, 'Thứ Hai', 23, 'Tháng 3'), chu(232, 50, 'Hôm nay là', { s: 18, a: 'middle' }), dongO(232, 62, ['ngày', null]))),
    chon(1, 'Bé đi học từ thứ Hai đến thứ Sáu. Mỗi tuần bé đi học mấy ngày?', ['4 ngày', '5 ngày', '6 ngày', '7 ngày'], 1, {
      hinh: tuan([0, 1, 2, 3, 4]),
      giai: 'Đếm các ngày tô vàng: thứ Hai, Ba, Tư, Năm, Sáu. Bé đi học 5 ngày.',
    }),
    noi(1, 'Nối mỗi ngày với ngày ngay sau nó.', [['Thứ Hai', 'Thứ Ba'], ['Thứ Năm', 'Thứ Sáu'], ['Chủ nhật', 'Thứ Hai tuần sau']], {
      giai: 'Sau thứ Hai là thứ Ba, sau thứ Năm là thứ Sáu, sau Chủ nhật là thứ Hai của tuần sau.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    chonCanh(2, 'Hôm nay là thứ Tư (tô vàng). Chạm vào ngày kia.', tuan([2]), oTuan, [4], {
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
    ((v) => dienHinh(2, 'Hôm nay là thứ Ba ngày 8. Điền ngày vào tờ lịch ngày mai.', { h: 132, ve: v.ve }, voiDap(v, 9), {
      giai: 'Ngày mai thêm 1 ngày: 8 thêm 1 là 9. Ngày mai là thứ Tư ngày 9.',
    }))(haiTo(toLich(30, 8, 100, 'Thứ Ba', 8, 'Hôm nay'), toO(190, 8, 100, 'Thứ Tư', 'Ngày mai'))),
    ((v) => dienHinh(2, 'Hôm nay là thứ Sáu ngày 20. Điền ngày vào tờ lịch hôm qua.', { h: 132, ve: v.ve }, voiDap(v, 19), {
      giai: 'Hôm qua bớt 1 ngày: 20 bớt 1 là 19.',
    }))(haiTo(toO(30, 8, 100, 'Thứ Năm', 'Hôm qua'), toLich(190, 8, 100, 'Thứ Sáu', 20, 'Hôm nay'))),
    xep(2, 'Sắp xếp các ngày theo thứ tự, bắt đầu từ thứ Năm.', ['Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật', 'Thứ Hai'], {
      giai: 'Sau thứ Năm là thứ Sáu, thứ Bảy, Chủ nhật, rồi đến thứ Hai tuần sau.',
    }),
    chonCanh(2, 'Bé học từ thứ Hai đến thứ Sáu. Chạm vào các ngày bé được nghỉ học.', tuan(), oTuan, [5, 6], {
      giai: 'Bé nghỉ học vào hai ngày cuối tuần: thứ Bảy và Chủ nhật.',
    }),
    dungSai(2, 'Thứ Tư đứng giữa thứ Ba và thứ Năm.', true, {
      hinh: tuan([1, 2, 3]),
      giai: 'Đúng. Thứ tự là thứ Ba, thứ Tư, thứ Năm.',
    }),
    ((v) => dienHinh(2, 'Từ thứ Hai đến thứ Năm (tính cả hai ngày) có mấy ngày?', { h: 140, ve: v.ve }, voiDap(v, 4), {
      giai: 'Đếm: thứ Hai, thứ Ba, thứ Tư, thứ Năm. Có 4 ngày.',
    }))(gop(tuan([0, 1, 2, 3]).ve, `<path d="M9 72 V80 H178 V72" fill="none" stroke="${C.blue}" stroke-width="2.5"/>`, dongO(94, 88, [null, 'ngày']))),
    chon(2, 'Ngày nào đứng ngay trước thứ Hai?', ['Thứ Ba', 'Thứ Bảy', 'Thứ Sáu', 'Chủ nhật'], 3, {
      hinh: tuan([0]),
      giai: 'Trước thứ Hai là Chủ nhật của tuần trước.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    chon(3, 'Lan học vẽ vào thứ Bảy hằng tuần. Tuần này Lan học vẽ ngày 11. Tuần sau Lan học vẽ ngày mấy?', ['Ngày 12', 'Ngày 17', 'Ngày 18', 'Ngày 21'], 2, {
      giai: 'Một tuần có 7 ngày. Thứ Bảy tuần sau là 11 thêm 7: ngày 18.',
    }),
    ((v) => dienHinh(3, 'Hôm nay là thứ Năm ngày 10. Điền ngày vào tờ lịch thứ Năm tuần trước.', { h: 132, ve: v.ve }, voiDap(v, 3), {
      giai: 'Tuần trước lùi lại 7 ngày: 10 bớt 7 là 3.',
    }))(haiTo(toO(30, 8, 100, 'Thứ Năm', 'Tuần trước'), toLich(190, 8, 100, 'Thứ Năm', 10, 'Hôm nay'))),
    chon(3, 'Hôm qua là thứ Hai. Ngày mai là thứ mấy?', ['Thứ Tư', 'Thứ Ba', 'Thứ Năm', 'Chủ nhật'], 0, {
      giai: 'Hôm qua là thứ Hai thì hôm nay là thứ Ba. Ngày mai là thứ Tư.',
    }),
    chon(3, 'Ngày kia là thứ Bảy. Hôm nay là thứ mấy?', ['Thứ Sáu', 'Thứ Tư', 'Thứ Hai', 'Thứ Năm'], 3, {
      giai: 'Ngày kia là thứ Bảy thì ngày mai là thứ Sáu, hôm nay là thứ Năm.',
    }),
    ((v) => dienHinh(3, 'Hôm nay là thứ Hai ngày 5. Điền ngày vào tờ lịch thứ Hai tuần sau và thứ Hai tuần sau nữa.', { h: 112, ve: v.ve }, voiDap(v, 12, 19), {
      giai: 'Mỗi tuần thêm 7 ngày: 5 thêm 7 là 12, 12 thêm 7 là 19.',
    }))(gop(toLich(8, 6, 86, 'Thứ Hai', 5, 'Hôm nay'), muiTen(97, 55, 114, 55), toO(117, 6, 86, 'Thứ Hai', 'Tuần sau'), muiTen(206, 55, 223, 55), toO(226, 6, 86, 'Thứ Hai', 'Tuần sau nữa'))),
    dien(3, '1 tuần lễ và 3 ngày là ___ ngày.', [10], {
      giai: '1 tuần lễ là 7 ngày. 7 ngày thêm 3 ngày là 10 ngày.',
    }),
    dungSai(3, 'Hôm nay là thứ Sáu ngày 14 thì thứ Sáu tuần trước là ngày 8.', false, {
      giai: 'Sai. Lùi lại 7 ngày: 14 bớt 7 là 7. Thứ Sáu tuần trước là ngày 7.',
    }),
    chonCanh(3, 'Hôm nay là thứ Tư. Chạm vào các ngày còn lại của tuần này (sau hôm nay).', { h: 92, ve: tuan([2]).ve + chu(116, 86, 'Hôm nay', { s: 13, a: 'middle', c: C.blue }) }, oTuan, [3, 4, 5, 6], {
      giai: 'Sau thứ Tư, tuần này còn thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.',
    }),
    chon(3, 'Mẹ đi công tác từ thứ Hai, đi đúng 1 tuần thì về. Mẹ về vào thứ mấy?', ['Chủ nhật', 'Thứ Ba', 'Thứ Hai', 'Thứ Bảy'], 2, {
      hinh: tuan([0]),
      giai: 'Đúng 1 tuần (7 ngày) sau thứ Hai lại là thứ Hai.',
    }),
    ((v) => dienHinh(3, 'Mỗi tuần có 2 ngày nghỉ cuối tuần (tô vàng). 2 tuần có bao nhiêu ngày nghỉ cuối tuần?', { h: 132, ve: v.ve }, voiDap(v, 4), {
      giai: 'Mỗi tuần 2 ngày, 2 tuần là 2 và 2: 4 ngày.',
    }))(haiTuan([5, 6], 'ngày nghỉ')),
  ],
} satisfies Bai;
