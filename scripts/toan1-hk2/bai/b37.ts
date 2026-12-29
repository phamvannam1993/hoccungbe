import { chon, chonCanh, chonNhieu, dien, dienHinh, dungSai, noi, xep, type Bai } from '../kieu';
import { anh, C, chu, dongHo, lichThang, muiTen, o, toLich } from '../ve';
import { dongO, gop, toO, voiDap, type VeO } from './_cong-tru';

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
const TEN = chu(160, 17, 'THÁNG 6', { s: 15, w: 800, a: 'middle', c: C.red });
const SO_HANG = Math.ceil((BAT_DAU + SO_NGAY) / 7);
const gocNgay = (d: number, ch: number) => { const k = BAT_DAU + d - 1; return { x: 20 + (k % 7) * 40, y: 42 + Math.floor(k / 7) * ch }; };
/** Lịch để chạm từng ngày (hàng cao 30). Chỉ số vật = ngày − 1. */
const lichCham = (to: Record<number, string> = {}) => ({ h: 48 + SO_HANG * 30, ve: TEN + lichThang(20, 22, 40, 30, BAT_DAU, SO_NGAY, to) });
const oCham = Array.from({ length: SO_NGAY }, (_, i) => ({ ...gocNgay(i + 1, 30), w: 40, h: 30, t: String(i + 1) }));
const ngay = (...d: number[]) => d.map((x) => x - 1);
/** Lịch hàng cao 38: ngày `d` để trống thành ô điền ngay trên tờ lịch. */
const lichDien = (to: Record<number, string>, d: number): VeO => {
  const g = gocNgay(d, 38);
  const k = { x: g.x + 3, y: g.y + 1, w: 34, h: 36 };
  return { ve: TEN + lichThang(20, 22, 40, 38, BAT_DAU, SO_NGAY, to, [d]) + o(k.x, k.y, k.w, k.h, '', 'trong'), o: [k] };
};
/** Lịch kèm một dòng có ô điền ngay dưới. */
const lichCau = (to: Record<number, string>, phan: (string | null)[]) => gop(lich(to).ve, dongO(160, 188, phan));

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
const oTuan = THU.map(([a, b], i) => ({ x: 7 + i * 44.5, y: 12, w: 40, h: 56, t: `${a} ${b}` }));
/** Hai dải tuần (mỗi dải 7 ô nhỏ), ô điền bên phải. */
const haiTuan = (nhan: string): VeO => {
  const ten = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const ve = [10, 64].map((y) => ten.map((t, i) => `<rect x="${10 + i * 33}" y="${y}" width="30" height="44" rx="6" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>` +
    chu(25 + i * 33, y + 27, t, { s: 13, a: 'middle', c: i === 6 ? C.red : C.ink })).join('')).join('') +
    chu(126, 124, 'Tuần 1 ở trên, tuần 2 ở dưới', { s: 12, a: 'middle', c: C.mute });
  const k = { x: 254, y: 38, w: 56, h: 46 };
  return { ve: ve + o(k.x, k.y, k.w, k.h, '', 'trong') + chu(282, 104, nhan, { s: 13, a: 'middle', c: C.mute }), o: [k] };
};
const dh = (g: number) => ({ w: 120, h: 120, ve: dongHo(60, 60, 54, g) });

export default {
  so: 37,
  ten: 'Bài 37: Luyện tập chung',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Đồng hồ chỉ mấy giờ?', ['10 giờ', '12 giờ', '1 giờ', '2 giờ'], 3, {
      hinh: motDH(2),
      giai: 'Kim dài chỉ số 12, kim ngắn chỉ số 2: 2 giờ.',
    }),
    ((v) => dienHinh(1, 'Đồng hồ chỉ mấy giờ? Điền vào ô.', { h: 150, ve: v.ve }, voiDap(v, 12), {
      giai: 'Hai kim cùng chỉ số 12: đồng hồ chỉ 12 giờ.',
    }))(gop(dongHo(110, 75, 66, 12), dongO(240, 53, [null, 'giờ']))),
    chon(1, 'Đồng hồ nào chỉ 5 giờ?', ['', '', '', ''], 2, {
      giai: '5 giờ: kim ngắn chỉ số 5, kim dài chỉ số 12.',
    }, [dh(7), dh(11), dh(5), dh(1)]),
    chon(1, 'Hôm nay là thứ Năm. Ngày mai là thứ mấy?', ['Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], 2, {
      hinh: { h: 130, ve: toLich(110, 8, 100, 'Thứ Năm', 7, 'Hôm nay') },
      giai: 'Sau thứ Năm là thứ Sáu.',
    }),
    ((v) => dienHinh(1, 'Nhìn tờ lịch rồi điền số ngày của hôm nay.', { h: 132, ve: v.ve }, voiDap(v, 30), {
      giai: 'Số to trên tờ lịch là ngày: hôm nay là ngày 30.',
    }))(gop(toLich(36, 8, 100, 'Chủ nhật', 30, 'Tháng 11'), chu(232, 50, 'Hôm nay là', { s: 18, a: 'middle' }), dongO(232, 62, ['ngày', null]))),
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
    ((v) => dienHinh(1, 'Cả nhà ăn tối lúc mấy giờ? Điền vào ô dưới đồng hồ.', { h: 200, ve: v.ve }, voiDap(v, 7), {
      giai: 'Kim ngắn chỉ số 7, kim dài chỉ số 12: cả nhà ăn tối lúc 7 giờ.',
    }))(gop(anh('bowl', 18, 30, 110) + dongHo(232, 75, 66, 7), dongO(232, 150, [null, 'giờ']))),

    /* ───── Chặng 2 · Luyện tập ───── */
    chon(2, 'Hôm nay là thứ Bảy. Ngày kia là thứ mấy?', ['Chủ nhật', 'Thứ Ba', 'Thứ Hai', 'Thứ Sáu'], 2, {
      hinh: tuan([5]),
      giai: 'Ngày mai là Chủ nhật, ngày kia là thứ Hai.',
    }),
    ((v) => dienHinh(2, 'Hai đồng hồ chỉ giờ phim hoạt hình bắt đầu và kết thúc. Phim chiếu trong mấy giờ?', { h: 180, ve: v.ve }, voiDap(v, 2), {
      giai: 'Từ 3 giờ đến 5 giờ: 4 giờ, 5 giờ. Phim chiếu 2 giờ.',
    }))(gop(dongHo(70, 74, 58, 3) + chu(70, 160, 'Bắt đầu', { s: 15, a: 'middle', c: C.mute }), chu(161, 34, 'Chiếu', { s: 15, a: 'middle' }),
      { ve: o(135, 42, 52, 42, '', 'trong'), o: [{ x: 135, y: 42, w: 52, h: 42 }] }, muiTen(134, 100, 190, 100), chu(161, 124, 'giờ', { s: 15, a: 'middle' }),
      dongHo(250, 74, 58, 5) + chu(250, 160, 'Kết thúc', { s: 15, a: 'middle', c: C.mute }))),
    chon(2, 'Nhìn tờ lịch tháng 6. Ngày 1 là thứ mấy?', ['Thứ Hai', 'Thứ Ba', 'Thứ Bảy', 'Chủ nhật'], 3, {
      hinh: lich({ 1: C.sun }),
      giai: 'Ngày 1 nằm ở cột CN: Chủ nhật.',
    }),
    ((v) => dienHinh(2, 'Ngày 16 tháng 6 (tô vàng) là thứ Hai. Điền ngày thứ Hai ngay trước đó vào ô trên lịch.', { h: 48 + SO_HANG * 38, ve: v.ve }, voiDap(v, 9), {
      giai: 'Lùi 1 tuần (7 ngày): 16 bớt 7 là 9. Ngày đó nằm ngay trên ngày 16.',
    }))(lichDien({ 16: C.sun }, 9)),
    chonCanh(2, 'Chạm vào tất cả các ngày thứ Bảy trên tờ lịch tháng 6.', lichCham(), oCham, ngay(7, 14, 21, 28), {
      giai: 'Các ngày ở cột T7: 7, 14, 21, 28.',
    }),
    ((v) => dienHinh(2, 'Hôm nay là ngày 21. Còn mấy ngày nữa là đến ngày 30?', { h: 240, ve: v.ve }, voiDap(v, 9), {
      giai: 'Đếm tiếp từ 21 đến 30: 22, 23, …, 30 là 9 ngày (30 bớt 21 là 9).',
    }))(lichCau({ 21: C.sky, 30: C.sun }, ['Còn', null, 'ngày nữa'])),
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
    ((v) => dienHinh(2, '2 tuần lễ có bao nhiêu ngày?', { h: 132, ve: v.ve }, voiDap(v, 14), {
      giai: 'Mỗi tuần 7 ngày. 7 ngày và 7 ngày là 14 ngày.',
    }))(haiTuan('ngày')),

    /* ───── Chặng 3 · Thử thách ───── */
    chon(3, 'Hôm qua là thứ Năm. Ngày kia là thứ mấy?', ['Thứ Sáu', 'Thứ Bảy', 'Chủ nhật', 'Thứ Hai'], 2, {
      giai: 'Hôm qua là thứ Năm thì hôm nay là thứ Sáu, ngày mai là thứ Bảy, ngày kia là Chủ nhật.',
    }),
    ((v) => dienHinh(3, 'Hôm nay là thứ Tư ngày 10. Điền ngày vào tờ lịch thứ Tư tuần trước và thứ Tư tuần sau.', { h: 112, ve: v.ve }, voiDap(v, 3, 17), {
      giai: 'Tuần trước bớt 7: 10 bớt 7 là 3. Tuần sau thêm 7: 10 thêm 7 là 17.',
    }))(gop(toO(8, 6, 86, 'Thứ Tư', 'Tuần trước'), muiTen(97, 55, 114, 55), toLich(117, 6, 86, 'Thứ Tư', 10, 'Hôm nay'), muiTen(206, 55, 223, 55), toO(226, 6, 86, 'Thứ Tư', 'Tuần sau'))),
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
    ((v) => dienHinh(3, 'Tháng 6 có mấy ngày Chủ nhật?', { h: 240, ve: v.ve }, voiDap(v, 5), {
      giai: 'Cột CN có các ngày 1, 8, 15, 22, 29: 5 ngày Chủ nhật.',
    }))(lichCau({}, ['Có', null, 'ngày Chủ nhật'])),
    dungSai(3, 'Nếu hôm nay là Chủ nhật thì 7 ngày nữa cũng là Chủ nhật.', true, {
      hinh: tuan([6]),
      giai: 'Đúng. 7 ngày là đúng 1 tuần, nên lại là Chủ nhật.',
    }),
    chon(3, 'Mỗi ngày Nam đọc sách 1 giờ. Từ thứ Hai đến thứ Sáu, Nam đọc sách tất cả mấy giờ?', ['1 giờ', '5 giờ', '6 giờ', '7 giờ'], 1, {
      hinh: tuan([0, 1, 2, 3, 4]),
      giai: 'Từ thứ Hai đến thứ Sáu là 5 ngày, mỗi ngày 1 giờ: 5 giờ.',
    }),
    ((v) => dienHinh(3, 'Cả nhà bắt đầu chơi ở công viên lúc đồng hồ chỉ như hình và chơi trong 2 giờ. Cả nhà chơi xong lúc mấy giờ?', { h: 160, ve: v.ve }, voiDap(v, 10), {
      giai: 'Đồng hồ chỉ 8 giờ. Đếm thêm 2 giờ: 9 giờ, 10 giờ. Cả nhà chơi xong lúc 10 giờ.',
    }))(gop(dongHo(80, 74, 60, 8) + chu(80, 154, 'Bắt đầu', { s: 14, a: 'middle', c: C.mute }), chu(181, 66, 'chơi 2 giờ', { s: 14, a: 'middle', c: C.blue }), muiTen(154, 80, 208, 80),
      chu(264, 60, 'Chơi xong', { s: 16, a: 'middle' }), dongO(264, 72, [null, 'giờ']))),
    chonCanh(3, 'Thứ Ba và thứ Bảy được tô vàng. Chạm vào các ngày nằm giữa thứ Ba và thứ Bảy.', tuan([1, 5]), oTuan, [2, 3, 4], {
      giai: 'Giữa thứ Ba và thứ Bảy có thứ Tư, thứ Năm, thứ Sáu.',
    }),
  ],
} satisfies Bai;
