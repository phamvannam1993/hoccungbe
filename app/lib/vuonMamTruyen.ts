// Truyện bé chọn của Vườn Mầm — mỗi trang đọc to một câu; trang có `chon` là chỗ rẽ, bé chạm cách xử lý.
// Chọn sai: nghe lời giải thích nhẹ nhàng rồi chọn lại (không phạt). Hình: id VAT, ảnh tĩnh "/…", "cx:…".
import { LINH_VAT } from './vuonMam';

export type LuaChonTruyen = { x: string; nhan: string; dung: boolean; phanHoi: string };
export type TrangTruyen = { loi: string; hinh: string[]; chon?: LuaChonTruyen[] };
export type Truyen = { ma: string; ten: string; bai: string; trang: TrangTruyen[] };

export const TRUYEN: Truyen[] = [
  {
    ma: 'di-lac', ten: 'Hổ Con đi lạc', bai: 'Đi lạc thì nhờ chú công an, nhớ số điện thoại của bố mẹ.',
    trang: [
      { loi: 'Hổ Con cùng mẹ đi chợ.', hinh: [LINH_VAT, 'me', 'cai-cho'] },
      { loi: 'Mải xem bóng bay, Hổ Con quay lại thì không thấy mẹ đâu nữa.', hinh: [LINH_VAT, 'bong-bay'] },
      {
        loi: 'Hổ Con nên nhờ ai giúp?', hinh: [LINH_VAT],
        chon: [
          { x: 'cong-an', nhan: 'Chú công an', dung: true, phanHoi: 'Đúng rồi! Chú công an sẽ giúp Hổ Con tìm mẹ.' },
          { x: 'khi', nhan: 'Bạn khỉ', dung: false, phanHoi: 'Bạn khỉ không giúp tìm mẹ được đâu. Bé chọn lại nhé.' },
          { x: 'ca-sau', nhan: 'Cá sấu', dung: false, phanHoi: 'Cá sấu nguy hiểm lắm, tránh xa ra nhé!' },
        ],
      },
      { loi: 'Chú công an hỏi: Mẹ cháu tên gì? Số điện thoại của mẹ là bao nhiêu?', hinh: ['cong-an', LINH_VAT] },
      { loi: 'Hổ Con nhớ số điện thoại của mẹ. Chú gọi ngay cho mẹ.', hinh: ['cong-an'] },
      { loi: 'Mẹ đến rồi! Hổ Con ôm mẹ thật chặt.', hinh: [LINH_VAT, 'me'] },
    ],
  },
  {
    ma: 'chia-do', ten: 'Hổ Con chia đồ chơi', bai: 'Cùng chơi chung thì vui hơn.',
    trang: [
      { loi: 'Hổ Con có một chiếc ô tô đồ chơi rất đẹp.', hinh: [LINH_VAT, 'o-to'] },
      { loi: 'Bạn Thỏ đến nhà chơi. Thỏ cũng muốn chơi ô tô.', hinh: ['tho', 'o-to'] },
      {
        loi: 'Hổ Con nên làm gì?', hinh: [LINH_VAT],
        chon: [
          { x: 'tho', nhan: 'Rủ bạn chơi cùng', dung: true, phanHoi: 'Đúng rồi! Hai bạn cùng chơi thật vui.' },
          { x: 'o-to', nhan: 'Ôm chặt ô tô', dung: false, phanHoi: 'Bạn Thỏ sẽ buồn đấy. Bé chọn lại nhé.' },
          { x: 'cx:gian', nhan: 'Giận dỗi', dung: false, phanHoi: 'Giận dỗi thì chẳng ai vui cả. Bé chọn lại nhé.' },
        ],
      },
      { loi: 'Hai bạn thay nhau lái ô tô, cười khúc khích.', hinh: ['tho', LINH_VAT] },
      { loi: 'Thỏ cho Hổ Con chơi quả bóng bay. Chia nhau đồ chơi thật vui!', hinh: ['bong-bay', 'tho'] },
    ],
  },
  {
    ma: 'danh-rang', ten: 'Hổ Con đánh răng', bai: 'Đánh răng trước khi đi ngủ và khi thức dậy.',
    trang: [
      { loi: 'Tối rồi. Hổ Con ăn hết bát cơm.', hinh: [LINH_VAT, 'com'] },
      {
        loi: 'Mẹ hỏi: Trước khi đi ngủ, con phải làm gì nhỉ?', hinh: ['me'],
        chon: [
          { x: 'rang', nhan: 'Đánh răng', dung: true, phanHoi: 'Đúng rồi! Đánh răng cho răng trắng khoẻ.' },
          { x: 'ti-vi', nhan: 'Xem ti vi', dung: false, phanHoi: 'Xem ti vi muộn sẽ khó ngủ. Bé chọn lại nhé.' },
          { x: 'bong-bay', nhan: 'Chơi bóng', dung: false, phanHoi: 'Tối rồi, mai mình chơi tiếp nhé. Bé chọn lại nào.' },
        ],
      },
      { loi: 'Hổ Con chải răng trên, răng dưới, rồi súc miệng thật sạch.', hinh: ['rang', LINH_VAT] },
      { loi: 'Răng trắng tinh! Hổ Con lên giường đi ngủ.', hinh: ['giuong'] },
      { loi: 'Sáng mai thức dậy, Hổ Con lại đánh răng nhé.', hinh: ['bau-troi', LINH_VAT] },
    ],
  },
];

export const truyenTheoMa = (ma: string) => TRUYEN.find((t) => t.ma === ma);
