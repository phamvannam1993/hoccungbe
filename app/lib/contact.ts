// Kênh liên hệ chính thức của Bé Hay Học — dùng chung cho nút nổi, trang hỗ trợ, khu Toán IQ.

export const CONTACT = {
  zalo: '0966900893',
  zaloDisplay: '0966 900 893',
  /** Nhóm Zalo cộng đồng phụ huynh Bé Hay Học. */
  zaloGroup: 'https://zalo.me/g/b57ymapkzmozozlw8mxh',
  facebookPage: 'https://www.facebook.com/profile.php?id=61593302216660',
  /** Messenger của fanpage (m.me/<ID trang>). */
  messenger: 'https://m.me/61593302216660',
  supportPath: '/ho-tro',
  guidePath: '/huong-dan',
  donatePath: '/ung-ho',
};

export const zaloLink = (phone = CONTACT.zalo) => `https://zalo.me/${phone}`;

/**
 * Chủ quản website (cá nhân) — bắt buộc công khai theo Luật TMĐT 122/2025 và NĐ 248/2026 (Điều 4):
 * tên, địa chỉ cư trú, mã số thuế cá nhân; hiện ở chân trang và các trang chính sách (mở lại 18/12/2026
 * khi nộp thông báo website TMĐT). Phải khớp từng chữ với tờ khai thông báo;
 * đổi gì ở đây thì nộp sửa đổi thông báo trong 20 ngày làm việc.
 */
export const OWNER = {
  name: 'Phạm Văn Nam',
  /** Mã số thuế cá nhân = số định danh cá nhân (CCCD 12 số). */
  taxCode: '033093015024',
  address: 'Tổ dân phố số 36 Mỹ Đình, Phường Từ Liêm, Thành phố Hà Nội',
  phone: '0966900893',
  phoneDisplay: '0966 900 893',
  email: 'behayhoc@gmail.com',
  domain: 'behayhoc.com',
};
