// Bán gói ngay trên web (tạo đơn, QR payOS / chuyển khoản, tự mở khi tiền về) hay chỉ mời liên hệ.
//
// Tắt (mặc định): web chỉ giới thiệu gói + giá, bấm mua thì mời nhắn Zalo / Messenger; chốt đơn và nhận
// tiền ngoài web, admin tạo mã ở /admin/ma-kich-hoat rồi gửi cho phụ huynh tự nhập. Web không có chức năng
// đặt hàng trực tuyến nên chưa phải thông báo website TMĐT (Luật TMĐT 122/2025, NĐ 248/2026).
// Bật lại (NEXT_PUBLIC_BAN_TREN_WEB=1, hoặc đổi mặc định ở đây) sau khi được xác nhận thông báo — 11/12/2026
// hệ thống thông báo đòi tài khoản gắn doanh nghiệp / hộ kinh doanh, cá nhân chưa gửi duyệt được.
export const BAN_TREN_WEB = process.env.NEXT_PUBLIC_BAN_TREN_WEB === '1';
