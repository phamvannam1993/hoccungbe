// Bán gói ngay trên web (tạo đơn, QR payOS / chuyển khoản, tự mở khi tiền về) hay chỉ mời liên hệ.
//
// Bật (mặc định, từ 11/12/2026 — đang nộp thông báo website TMĐT theo Luật 122/2025, NĐ 248/2026).
// Tắt bằng NEXT_PUBLIC_BAN_TREN_WEB=0 (build lại): web chỉ giới thiệu gói + giá, bấm mua thì mời nhắn
// Zalo / Messenger; chốt đơn và nhận tiền ngoài web, admin tạo mã ở /admin/ma-kich-hoat.
export const BAN_TREN_WEB = process.env.NEXT_PUBLIC_BAN_TREN_WEB !== '0';
