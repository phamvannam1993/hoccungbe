/**
 * Chuẩn hoá danh sách lựa chọn của câu hỏi về MỘT dạng: [{ key, text }].
 *
 * Dữ liệu cũ lưu nhiều kiểu: seed lớp 2 đợt 3 lưu đối tượng {A:'43', B:'44', …} (153 câu), có chỗ lưu chuỗi JSON,
 * có chỗ mảng chữ ['43','44']. Trang làm bài chỉ hiểu mảng {key, text} → câu "Chọn đáp án đúng nhất" không hiện
 * lựa chọn nào (lỗi thật: "Có 53 quả cam, bán đi 8 quả. Còn lại?"). Mảng {key,…} đúng chuẩn giữ nguyên.
 *
 * Bản phía API: api-hoccungbe/src/common/luaChon.ts (gắn vào entity Quiz). Bản này cho dữ liệu cũ / API chưa cập nhật.
 */
export function chuanHoaLuaChon(raw: unknown): { key: string; text: string; [k: string]: unknown }[] | undefined {
  let x = raw;
  if (typeof x === 'string') {
    try {
      x = JSON.parse(x);
    } catch {
      return undefined;
    }
  }
  if (x == null) return undefined;
  if (Array.isArray(x)) {
    if (x.every((o) => typeof o === 'string' || typeof o === 'number'))
      return x.map((t, i) => ({ key: String.fromCharCode(65 + i), text: String(t) }));
    return x as { key: string; text: string }[];
  }
  if (typeof x === 'object') return Object.entries(x as Record<string, unknown>).map(([key, text]) => ({ key, text: String(text ?? '') }));
  return undefined;
}

/** Loại câu cố ý lưu lựa chọn dạng đối tượng ({d1:'🟥'}, bảng điền số) — không chuẩn hoá. */
export const GIU_DANG_DOI_TUONG = new Set(['counting', 'table_fill']);
