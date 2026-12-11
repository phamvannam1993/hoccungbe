/**
 * Minh hoạ câu đếm / cộng trừ bằng ẢNH THẬT trong kho vocab_images.
 *
 * Đề kiểu "Có 3 con vịt và 2 con gà. Có tất cả bao nhiêu con?" → hàng ảnh [3 vịt] [2 gà].
 * Làm rất thận trọng: chỉ khi MỌI cụm "số + đơn vị + vật" trong đề đều nhận ra được và có ảnh.
 * Có cụm nào lạ ("9 con vật", "4 quả màu đỏ", "9 chiếc?") → trả null, câu hiển thị như cũ.
 */

/** Đơn vị đếm đứng giữa số và tên vật. */
const DON_VI = ['con', 'quả', 'trái', 'cái', 'chiếc', 'củ', 'chú', 'cây', 'viên', 'cuốn', 'quyển', 'bắp', 'lá', 'bông', 'bạn', 'hạt', 'cục', 'bong'];

/**
 * Tên vật (tiếng Việt) → khoá ảnh trong kho (trang /admin/vocabulary). Khoá đã nối mà chưa tải ảnh thì câu
 * giữ như cũ; tải ảnh lên là tự hiện. Giá trị null = danh sách từ vựng chưa có từ này
 * (đặt vào để "gấu bông" không bị "gấu" nuốt mất, và để liệt kê ảnh cần bổ sung).
 * Cụm dài đặt trước.
 */
export const VAT_ANH: [string, string | null][] = [
  // cụm nhiều chữ / dễ nhầm
  ['gấu bông', 'do-choi:teddy bear'], ['gà con', 'dong-vat:chick'], ['vịt con', 'dong-vat:duckling'], ['mèo con', 'dong-vat:kitten'],
  ['chó con', 'dong-vat:puppy'], ['cá vàng', 'dong-vat:goldfish'], ['bóng bay', 'do-choi:balloon'], ['búp bê', 'am-van:búp-bê'],
  ['ô tô', 'phuong-tien:car'], ['xe đạp', 'phuong-tien:bike'], ['xe máy', 'phuong-tien:motorbike'], ['xe buýt', 'phuong-tien:bus'],
  ['máy bay', 'phuong-tien:plane'], ['đồng hồ', 'am-van:đồng-hồ'], ['đu đủ', 'am-van:đu-đủ'], ['bút sáp', 'do-dung-hoc-tap:crayon'],
  ['bút màu', 'do-dung-hoc-tap:crayon'], ['cà rốt', 'rau-cu:carrot'], ['bắp cải', 'rau-cu:cabbage'], ['bí ngô', 'rau-cu:pumpkin'],
  ['dưa hấu', null], ['bánh quy', 'do-an:cookie'], ['quả bóng', 'do-choi:ball'], ['bóng đèn', null], ['lá cờ', 'am-van:cờ'], ['ngôi sao', null],
  ['bông hoa', 'thien-nhien:flower'], ['chiếc lá', 'thien-nhien:leaf'], ['con sâu', 'con-trung:caterpillar'], ['bong bóng', null], ['bạn nhỏ', null], ['hạt thóc', null],
  // con vật
  ['gà', 'am-van:gà'], ['vịt', 'dong-vat:duck'], ['chó', 'am-van:chó'], ['mèo', 'am-van:mèo'], ['cá', 'am-van:cá'],
  ['chim', 'am-van:chim'], ['thỏ', 'am-van:thỏ'], ['gấu', 'am-van:gấu'], ['lợn', 'am-van:lợn'], ['heo', 'am-van:lợn'],
  ['trâu', 'dong-vat:buffalo'], ['bò', 'dong-vat:cow'], ['ngựa', 'dong-vat:horse'], ['dê', 'am-van:dê'], ['cừu', 'dong-vat:sheep'],
  ['khỉ', 'am-van:khỉ'], ['hổ', 'am-van:hổ'], ['hươu', 'am-van:hươu'], ['ếch', 'am-van:ếch'], ['cua', 'am-van:cua'],
  ['kiến', 'am-van:kiến'], ['rùa', 'dong-vat:turtle'], ['sói', 'am-van:sói'], ['ngan', 'am-van:ngan'], ['chuột', 'dong-vat:mouse'],
  ['rắn', 'dong-vat:snake'], ['sư tử', 'dong-vat:lion'], ['voi', null], ['ong', 'con-trung:bee'], ['bướm', 'con-trung:butterfly'], ['sâu', 'con-trung:caterpillar'], ['ốc', null],
  ['tôm', null], ['nhím', null], ['sóc', null], ['vẹt', null], ['ngỗng', null], ['cò', 'am-van:cò'], ['dơi', 'am-van:dơi'],
  // quả, rau
  ['cam', 'am-van:cam'], ['chuối', 'am-van:chuối'], ['chanh', 'am-van:chanh'], ['dâu', 'am-van:dâu'], ['lê', 'am-van:lê'],
  ['dừa', 'am-van:dừa'], ['bưởi', 'am-van:bưởi'], ['khế', 'am-van:khế'], ['na', 'am-van:na'], ['mận', 'am-van:mận'],
  ['nhãn', 'am-van:nhãn'], ['gấc', 'am-van:gấc'], ['bầu', 'am-van:bầu'], ['táo', 'trai-cay:apple'], ['xoài', 'trai-cay:mango'], ['nho', 'trai-cay:grape'],
  ['dứa', 'trai-cay:pineapple'], ['đào', null], ['ớt', 'rau-cu:chili'], ['cà chua', 'rau-cu:tomato'], ['ngô', 'rau-cu:corn'], ['nấm', 'rau-cu:mushroom'], ['trứng', 'do-an:egg'],
  // đồ vật
  ['diều', 'do-choi:kite'], ['trống', 'do-choi:drum'], ['ghế', 'do-trong-nha:chair'], ['bàn', 'am-van:bàn'], ['cốc', 'do-trong-nha:cup'],
  ['bát', 'do-trong-nha:bowl'], ['đĩa', 'do-trong-nha:plate'], ['thìa', 'do-trong-nha:spoon'], ['đèn', 'am-van:đèn'],
  ['quạt', 'am-van:quạt'], ['thuyền', 'phuong-tien:boat'], ['thước', 'do-dung-hoc-tap:ruler'], ['tẩy', 'do-dung-hoc-tap:eraser'],
  ['cờ', 'am-van:cờ'], ['cây', 'am-van:cây'], ['áo', 'am-van:áo'], ['dép', 'am-van:dép'], ['ô', 'am-van:dù'], ['dù', 'am-van:dù'],
  ['giỏ', 'am-van:giỏ'], ['hộp', 'am-van:hộp'], ['bi', 'am-van:bi'], ['kéo', 'am-van:kéo'], ['còi', 'am-van:còi'],
  ['bóng', 'do-choi:ball'], ['bánh', 'do-an:cake'], ['kẹo', 'do-an:candy'], ['bút', 'do-dung-hoc-tap:pen'], ['sách', 'do-dung-hoc-tap:book'], ['vở', null], ['hoa', 'thien-nhien:flower'], ['lá', 'thien-nhien:leaf'],
  ['xe', null], ['nhà', null], ['mũ', 'quan-ao:hat'], ['nến', null],
];

export type NhomDem = { n: number; ten: string; anh: string };

const CHU = 'a-zà-ỹđ';

/** Kết quả phân tích: nhóm có ảnh, hoặc tên các vật thiếu ảnh (để thống kê). */
export function phanTichDem(
  text: string,
  kho: Record<string, string>,
): { nhom: NhomDem[] | null; thieu: string[] } {
  const t = String(text || '').normalize('NFC').toLowerCase();
  const thieu: string[] = [];
  // Câu chọn tranh, nhân chia, chục/đơn vị, "gồm"… → không minh hoạ.
  if (/tranh\s+nào|h[ìi]nh\s*(ả|a)nh\s+nào|h[ìi]nh\s+nào|mỗi|chục|gồm|trong đó|nhóm|túi|hộp|đĩa có|đếm|lần lượt/.test(t)) return { nhom: null, thieu };
  // Dãy số "3, 5, 1" → không minh hoạ.
  if (/\d\s*,\s*\d/.test(t)) return { nhom: null, thieu };
  const re = new RegExp(`(?:^|[^0-9${CHU}])(\\d+)\\s+(${DON_VI.join('|')})(?=[^${CHU}]|$)`, 'g');
  const nhom: NhomDem[] = [];
  let m: RegExpExecArray | null;
  let ok = true;
  let soCum = 0;
  while ((m = re.exec(t))) {
    soCum++;
    const n = Number(m[1]);
    const donVi = m[2];
    const sau = t.slice(m.index + m[0].length).trimStart();
    // Tìm vật ngay sau đơn vị (khớp dài nhất). Đơn vị cũng có thể chính là tên vật ("3 con" thì không).
    let ten: string | null = null;
    let khoa: string | null = null;
    for (const [k, v] of VAT_ANH) {
      if (new RegExp(`^${k}(?=[^${CHU}]|$)`).test(sau) || new RegExp(`^${k}(?=[^${CHU}]|$)`).test(`${donVi} ${sau}`)) {
        ten = k; khoa = v; break;
      }
    }
    if (!ten) { ok = false; continue; }
    const anh = khoa ? kho[khoa] : undefined;
    if (!anh) { thieu.push(ten); ok = false; continue; }
    if (n < 1 || n > 10) { ok = false; continue; }
    if (nhom.some((g) => g.ten === ten)) { ok = false; continue; } // "Có 7 chim… để có 10 chim" → bỏ
    nhom.push({ n, ten, anh });
  }
  // Mọi "số + chữ" trong đề phải là cụm đã nhận ra ("6 bong bóng", "7 bạn nhỏ" lọt ra → bỏ cả câu,
  // kẻo chỉ vẽ một nửa đề).
  const soChu = (t.match(new RegExp(`(?:^|[^0-9${CHU}])\\d+\\s+[${CHU}]`, 'g')) || []).length;
  if (soChu !== soCum) ok = false;
  if (!ok || soCum === 0 || nhom.length === 0 || nhom.length > 3) return { nhom: null, thieu };
  if (nhom.reduce((s, g) => s + g.n, 0) > 20) return { nhom: null, thieu };
  return { nhom, thieu };
}

/** Bỏ emoji trong chữ đề khi đã có hàng ảnh (tránh lặp hình, và theo quy ước không dùng emoji). */
export function boEmoji(text: string): string {
  return text
    .replace(/[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}️‍]+/gu, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\s+([.,?!:])/g, '$1');
}
