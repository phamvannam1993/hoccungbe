/**
 * Thay cho lookbehind `(?<=…)` / `(?<!…)` trong regex: Safari < 16.4 (iPhone 6, 7, 8 chưa lên iOS 16.4…) chưa có, tạo
 * regex là báo lỗi SyntaxError ngay. Cách dùng — bỏ phần lookbehind khỏi regex, đưa vào `truoc`:
 *
 *   s.replace(/(?<!\p{L})km(?!\p{L})/gu, ' ki lô mét ')
 *   s.replace(/km(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' ki lô mét '))
 *
 * `truoc` (neo `$`) xét mấy ký tự NGAY TRƯỚC chỗ khớp trong chuỗi gốc — `co` = true như (?<=…), false như (?<!…).
 * Không thoả thì giữ nguyên đoạn khớp. Kết quả giống hệt regex lookbehind (chỗ khớp bị loại không che chỗ khớp hợp lệ
 * nào với các mẫu đang dùng — đã so bằng dữ liệu ngẫu nhiên).
 * `thay`: chuỗi thay ($1, $2… như String.replace) hoặc hàm nhận (đoạn khớp, nhóm 1, nhóm 2…).
 */
export function chiKhi(truoc: RegExp, co: boolean, thay: string | ((...g: string[]) => string)) {
  return (...a: unknown[]): string => {
    const iOff = a.findIndex((x, i) => i > 0 && typeof x === 'number');
    const off = a[iOff] as number;
    const s = a[iOff + 1] as string;
    if (truoc.test(s.slice(Math.max(0, off - 8), off)) !== co) return a[0] as string;
    const g = a.slice(0, iOff) as string[];
    return typeof thay === 'string' ? thay.replace(/\$(\d)/g, (_, n) => g[+n] ?? '') : thay(...g);
  };
}
