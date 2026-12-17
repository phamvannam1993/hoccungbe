// Bán gói ngay trên web (tạo đơn, QR payOS / chuyển khoản, tự mở khi tiền về) hay chỉ mời liên hệ.
//
// Tắt (mặc định): web chỉ giới thiệu gói + giá, bấm mua thì mời nhắn Zalo / Messenger; nhận tiền ngoài web.
// Phụ huynh đã đăng nhập thì bấm vẫn ghi một đơn chờ duyệt (không QR / link thanh toán), admin duyệt ở /admin
// là gói tự mở; hoặc admin tạo mã ở /admin/ma-kich-hoat gửi phụ huynh tự nhập. Web không có chức năng
// đặt hàng trực tuyến nên chưa phải thông báo website TMĐT (Luật TMĐT 122/2025, NĐ 248/2026).
// Bật lại (NEXT_PUBLIC_BAN_TREN_WEB=1, hoặc đổi mặc định ở đây) sau khi được xác nhận thông báo — 11/12/2026
// hệ thống thông báo đòi tài khoản gắn doanh nghiệp / hộ kinh doanh, cá nhân chưa gửi duyệt được.
export const BAN_TREN_WEB = process.env.NEXT_PUBLIC_BAN_TREN_WEB === '1';

// Khi chưa bán trên web: bấm "Liên hệ mua" có ghi một đơn chờ duyệt vào tài khoản hay không. Tạm TẮT (17/12/2026,
// đang chờ xác nhận thông báo TMĐT): chọn gói rồi web tạo đơn có mã dễ bị coi là "chức năng đặt hàng trực tuyến".
// Tắt thì hộp liên hệ chỉ mời nhắn Zalo / Messenger; admin tạo mã ở /admin/ma-kich-hoat gửi phụ huynh.
// Bật lại (NEXT_PUBLIC_GHI_DON_LIEN_HE=1) hoặc bật thẳng BAN_TREN_WEB khi đã được xác nhận.
export const GHI_DON_LIEN_HE = process.env.NEXT_PUBLIC_GHI_DON_LIEN_HE === '1';
