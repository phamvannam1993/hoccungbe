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
 * Người phụ trách website. Chưa công khai MST / CCCD / địa chỉ: web đang tắt bán trực tiếp (BAN_TREN_WEB)
 * nên chưa phải thông báo TMĐT. Khi nộp thông báo (đứng tên hộ kinh doanh) thì thêm lại tên hộ, MST, địa chỉ
 * trụ sở — bắt buộc công khai theo NĐ 248/2026 Điều 4, khớp từng chữ với tờ khai — vào chân trang và các
 * trang chính sách.
 */
export const OWNER = {
  name: 'Phạm Văn Nam',
  phone: '0966900893',
  phoneDisplay: '0966 900 893',
  email: 'behayhoc@gmail.com',
  domain: 'behayhoc.com',
};
