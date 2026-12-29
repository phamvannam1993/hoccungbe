import { chon, chonNhieu, dien, dienHinh, dungSai, noi, xep, type Bai } from '../kieu';
import { anh, C, chu, dongHo } from '../ve';
import { gopO, hangO, type CoO } from './_tren-hinh';

/** Câu điền ngay trên hình: `v` đã có sẵn ô nét đứt và khung ô. */
const dh2 = (chang: 1 | 2 | 3, de: string, h: number, v: CoO, giai: string) => dienHinh(chang, de, { h, ve: v.ve }, v.o, { giai });
/** Hai đồng hồ (không nhãn), dưới mỗi đồng hồ một ô "[ ] giờ". */
const haiDHO = (g1: number, g2: number): CoO =>
  gopO(dongHo(85, 64, 56, g1) + dongHo(235, 64, 56, g2), hangO(130, [{ dap: g1 }, 'giờ'], { cx: 85, s: 20 }), hangO(130, [{ dap: g2 }, 'giờ'], { cx: 235, s: 20 }));

/* Bài 34. Xem giờ đúng trên đồng hồ — Chặng 1: đọc giờ đúng · Chặng 2: giờ và việc trong ngày · Chặng 3: khoảng thời gian, suy luận. */

/** Một đồng hồ to giữa khung. */
const motDH = (g: number) => ({ h: 150, ve: dongHo(160, 75, 68, g) });
/** Đồng hồ nhỏ làm hình cho lựa chọn / vế nối. */
const dh = (g: number) => ({ w: 120, h: 120, ve: dongHo(60, 60, 54, g) });
/** Hai đồng hồ cạnh nhau, có nhãn dưới. */
const haiDH = (g1: number, g2: number, l1 = '', l2 = '') => ({
  h: 160,
  ve: dongHo(85, 70, 56, g1) + dongHo(235, 70, 56, g2) + chu(85, 152, l1, { s: 14, a: 'middle', c: C.mute }) + chu(235, 152, l2, { s: 14, a: 'middle', c: C.mute }),
});

export default {
  so: 34,
  ten: 'Bài 34: Xem giờ đúng trên đồng hồ',
  cau: [
    /* ───── Chặng 1 · Làm quen ───── */
    chon(1, 'Đồng hồ chỉ mấy giờ?', ['3 giờ', '4 giờ', '6 giờ', '12 giờ'], 0, {
      hinh: motDH(3),
      giai: 'Kim dài chỉ số 12, kim ngắn chỉ số 3: đồng hồ chỉ 3 giờ.',
    }),
    dh2(1, 'Đồng hồ chỉ mấy giờ? Điền vào ô dưới đồng hồ.', 196, gopO(dongHo(160, 72, 66, 8), hangO(146, [{ dap: 8 }, 'giờ'], { s: 22 })),
      'Kim ngắn (màu đỏ) chỉ số 8, kim dài chỉ số 12: 8 giờ.'),
    chon(1, 'Đồng hồ nào chỉ 9 giờ?', ['', '', '', ''], 1, {
      giai: '9 giờ: kim dài chỉ số 12, kim ngắn chỉ số 9 (bên trái mặt đồng hồ).',
    }, [dh(6), dh(9), dh(12), dh(3)]),
    dungSai(1, 'Khi đồng hồ chỉ giờ đúng, kim dài luôn chỉ vào số 12.', true, {
      hinh: motDH(5),
      giai: 'Đúng. Giờ đúng thì kim dài chỉ số 12, kim ngắn chỉ số giờ.',
    }),
    chon(1, 'Kim ngắn (màu đỏ) đang chỉ vào số mấy?', ['2', '10', '11', '12'], 1, {
      hinh: motDH(10),
      giai: 'Kim ngắn màu đỏ chỉ số 10, nên đồng hồ chỉ 10 giờ.',
    }),
    noi(1, 'Nối mỗi đồng hồ với giờ đúng.', [['A', '7 giờ'], ['B', '11 giờ'], ['C', '2 giờ']], {
      giai: 'Nhìn kim ngắn: đồng hồ A chỉ 7 giờ, B chỉ 11 giờ, C chỉ 2 giờ.',
    }, [dh(7), dh(11), dh(2)]),
    dh2(1, 'Nhìn đồng hồ rồi điền số vào các ô.', 272,
      gopO(dongHo(160, 64, 58, 6), hangO(132, ['Kim dài chỉ số', { dap: 12 }], { s: 20 }),
        hangO(180, ['Kim ngắn chỉ số', { dap: 6 }], { s: 20 }), hangO(228, ['Đồng hồ chỉ', { dap: 6 }, 'giờ'], { s: 20 })),
      'Kim dài chỉ số 12, kim ngắn chỉ số 6: đồng hồ chỉ 6 giờ.'),
    chon(1, 'Lúc 12 giờ, hai kim đồng hồ chỉ vào đâu?', ['Kim dài chỉ 12, kim ngắn chỉ 6', 'Cả hai kim cùng chỉ số 12', 'Kim ngắn chỉ 12, kim dài chỉ 6'], 1, {
      giai: 'Lúc 12 giờ, kim dài chỉ số 12 và kim ngắn cũng chỉ số 12, hai kim chồng lên nhau.',
    }),
    chon(1, 'Bé thức dậy khi đồng hồ chỉ như hình. Bé thức dậy lúc mấy giờ?', ['5 giờ', '6 giờ', '7 giờ', '12 giờ'], 1, {
      hinh: { h: 150, ve: anh('bed', 14, 20, 120) + dongHo(232, 75, 66, 6) },
      giai: 'Kim ngắn chỉ số 6, kim dài chỉ số 12: bé dậy lúc 6 giờ sáng.',
    }),
    xep(1, 'Sắp xếp các giờ buổi sáng từ sớm đến muộn.', ['6 giờ', '7 giờ', '8 giờ', '9 giờ'], {
      giai: 'Giờ sớm hơn có số nhỏ hơn: 6 giờ, 7 giờ, 8 giờ, 9 giờ.',
    }),

    /* ───── Chặng 2 · Luyện tập ───── */
    chon(2, 'Đồng hồ nào chỉ 4 giờ?', ['', '', '', ''], 2, {
      giai: '4 giờ: kim ngắn chỉ số 4, kim dài chỉ số 12. Đừng nhầm với 8 giờ (kim ngắn chỉ số 8).',
    }, [dh(8), dh(5), dh(4), dh(2)]),
    dh2(2, 'Mỗi đồng hồ chỉ mấy giờ? Điền vào ô dưới đồng hồ.', 180, haiDHO(2, 10),
      'Đồng hồ bên trái có kim ngắn chỉ số 2: 2 giờ. Đồng hồ bên phải có kim ngắn chỉ số 10: 10 giờ.'),
    noi(2, 'Nối việc làm với giờ thích hợp.', [['Ăn sáng', '6 giờ sáng'], ['Ăn trưa', '11 giờ trưa'], ['Đi ngủ', '9 giờ tối']], {
      giai: 'Buổi sáng ăn sáng lúc 6 giờ, buổi trưa ăn trưa lúc 11 giờ, buổi tối đi ngủ lúc 9 giờ.',
    }),
    dungSai(2, 'Đồng hồ trong hình chỉ 3 giờ.', false, {
      hinh: motDH(9),
      giai: 'Sai. Kim ngắn chỉ số 9 nên đồng hồ chỉ 9 giờ.',
    }),
    chon(2, 'Nam đến trường lúc 7 giờ. Đồng hồ nào chỉ giờ Nam đến trường?', ['', '', '', ''], 0, {
      giai: 'Đồng hồ có kim ngắn chỉ số 7, kim dài chỉ số 12 là 7 giờ.',
    }, [dh(7), dh(12), dh(5), dh(1)]),
    dh2(2, 'Bé bắt đầu học bài và học xong như hai đồng hồ. Bé học bài trong mấy giờ? Điền vào ô.', 212,
      gopO(haiDH(7, 8, 'Bắt đầu', 'Học xong').ve, hangO(164, ['Bé học bài trong', { dap: 1 }, 'giờ'], { s: 20 })),
      'Bé bắt đầu lúc 7 giờ, học xong lúc 8 giờ. Từ 7 giờ đến 8 giờ là 1 giờ.'),
    chon(2, 'Kim ngắn chỉ số 11, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?', ['1 giờ', '10 giờ', '11 giờ', '12 giờ'], 2, {
      giai: 'Kim dài chỉ 12 là giờ đúng, kim ngắn chỉ số 11: 11 giờ.',
    }),
    dh2(2, 'Nhìn đồng hồ rồi điền số vào các ô.', 224,
      gopO(dongHo(160, 62, 56, 4), hangO(128, ['Đồng hồ đang chỉ', { dap: 4 }, 'giờ'], { s: 20 }), hangO(178, ['Thêm 1 giờ nữa là', { dap: 5 }, 'giờ'], { s: 20 })),
      'Đồng hồ chỉ 4 giờ. Thêm 1 giờ, kim ngắn chỉ số 5: 5 giờ.'),
    chon(2, 'Đồng hồ nào chỉ 1 giờ?', ['', '', '', ''], 1, {
      giai: '1 giờ: kim ngắn chỉ số 1, kim dài chỉ số 12.',
    }, [dh(11), dh(1), dh(7), dh(12)]),
    xep(2, 'Sắp xếp các việc theo thứ tự trong ngày, từ sớm đến muộn.', ['Thức dậy lúc 6 giờ sáng', 'Đi học lúc 7 giờ sáng', 'Ăn trưa lúc 11 giờ trưa', 'Đi ngủ lúc 9 giờ tối'], {
      giai: 'Sáng thức dậy rồi đi học, trưa ăn trưa, tối đi ngủ.',
    }),

    /* ───── Chặng 3 · Thử thách ───── */
    dh2(3, 'Xe buýt khởi hành và đến nơi như hai đồng hồ. Xe đi hết mấy giờ? Điền vào ô.', 212,
      gopO(haiDH(8, 11, 'Khởi hành', 'Đến nơi').ve, hangO(164, ['Xe đi hết', { dap: 3 }, 'giờ'], { s: 20 })),
      'Từ 8 giờ đến 11 giờ: 9 giờ, 10 giờ, 11 giờ. Xe đi hết 3 giờ.'),
    chon(3, 'Đồng hồ đang chỉ như hình. 2 giờ nữa đồng hồ chỉ mấy giờ?', ['2 giờ', '8 giờ', '11 giờ', '12 giờ'], 3, {
      hinh: motDH(10),
      giai: 'Đồng hồ chỉ 10 giờ. Thêm 1 giờ là 11 giờ, thêm 1 giờ nữa là 12 giờ.',
    }),
    dh2(3, 'Mai ngủ trưa và ngủ dậy như hai đồng hồ. Mai ngủ trưa mấy giờ? Điền vào ô.', 212,
      gopO(haiDH(12, 2, 'Đi ngủ trưa', 'Ngủ dậy').ve, hangO(164, ['Mai ngủ trưa', { dap: 2 }, 'giờ'], { s: 20 })),
      'Từ 12 giờ đến 1 giờ là 1 giờ, đến 2 giờ là 2 giờ. Mai ngủ trưa 2 giờ.'),
    dungSai(3, 'Lúc 6 giờ, kim dài và kim ngắn nằm thẳng một đường từ số 12 đến số 6.', true, {
      hinh: motDH(6),
      giai: 'Đúng. Lúc 6 giờ, kim dài chỉ số 12, kim ngắn chỉ số 6, hai kim thẳng hàng.',
    }),
    chon(3, 'Đồng hồ đang chỉ như hình. 1 giờ trước đó đồng hồ chỉ mấy giờ?', ['7 giờ', '8 giờ', '9 giờ', '10 giờ'], 1, {
      hinh: motDH(9),
      giai: 'Đồng hồ chỉ 9 giờ. 1 giờ trước đó là 8 giờ.',
    }),
    dien(3, 'Kim dài chỉ số 12, kim ngắn chỉ vào số lớn nhất trên mặt đồng hồ. Đồng hồ chỉ ___ giờ.', [12], {
      giai: 'Số lớn nhất trên mặt đồng hồ là 12. Kim ngắn chỉ số 12: 12 giờ.',
    }),
    chon(3, 'Buổi học bắt đầu và kết thúc như hai đồng hồ. Buổi học kéo dài mấy giờ?', ['3 giờ', '4 giờ', '5 giờ', '11 giờ'], 1, {
      hinh: haiDH(7, 11, 'Bắt đầu', 'Kết thúc'),
      giai: 'Từ 7 giờ đến 11 giờ: 8, 9, 10, 11. Buổi học kéo dài 4 giờ.',
    }),
    dh2(3, 'An tưới cây lúc đồng hồ chỉ như hình (buổi chiều). Bình tưới cây sau An 1 giờ. Bình tưới cây lúc mấy giờ chiều? Điền vào ô.', 200,
      gopO(anh('flower', 18, 25, 110) + dongHo(232, 75, 66, 5), hangO(150, ['Bình tưới:', { dap: 6 }, 'giờ chiều'], { s: 20 })),
      'An tưới cây lúc 5 giờ chiều. Sau 1 giờ là 6 giờ chiều.'),
    chonNhieu(3, 'Lúc mấy giờ thì kim ngắn chỉ vào một số lớn hơn 9? Chọn tất cả.', ['10 giờ', '8 giờ', '11 giờ', '12 giờ', '3 giờ'], [0, 2, 3], {
      giai: 'Các số lớn hơn 9 trên mặt đồng hồ là 10, 11, 12: 10 giờ, 11 giờ, 12 giờ.',
    }),
    chon(3, 'Đồng hồ này chạy nhanh 1 giờ. Giờ đúng lúc đó là mấy giờ?', ['1 giờ', '4 giờ', '5 giờ', '6 giờ'], 1, {
      hinh: motDH(5),
      giai: 'Đồng hồ chỉ 5 giờ nhưng nhanh hơn 1 giờ. Giờ đúng là 5 giờ bớt 1 giờ: 4 giờ.',
    }),
  ],
} satisfies Bai;
