// Bộ tranh cố định cho đề Toán lớp 1 cuối kì 1: mỗi tranh có số lượng xác định, tên file và câu lệnh (prompt) để
// nhờ AI vẽ (Gemini…). Ảnh đặt ở public/assets/de-toan-1/<ten>.png; tên nào đã có ảnh thì thêm vào ANH_DA_CO —
// đề sẽ dùng ảnh đó, chưa có thì dùng hình SVG tự vẽ cùng số lượng (tranh.ts).
// In danh sách prompt: npx tsx scripts/prompt-anh-de-toan-1.ts

/** Tên các ảnh đã có trong public/assets/de-toan-1 (đã kiểm đúng số lượng). */
export const ANH_DA_CO = new Set<string>([]);
export const duongAnh = (ten: string) => `/assets/de-toan-1/${ten}.png`;

export type CanhCong = { ten: string; a: number; b: number };
export const GIO_TRUNG: CanhCong[] = [[4, 2], [5, 3], [6, 1], [3, 4], [5, 2], [6, 3]].map(([a, b]) => ({ ten: `gio-trung-${a}-${b}`, a, b }));
/** Cây táo: a quả còn trên cây, b quả rụng (lúc đầu a + b quả). */
export const CAY_TAO: CanhCong[] = [[5, 2], [6, 3], [4, 3], [7, 1], [3, 2], [5, 4]].map(([a, b]) => ({ ten: `cay-tao-${a}-${b}`, a, b }));
export const AO_VIT: CanhCong[] = [[4, 2], [3, 3], [5, 1], [2, 3], [6, 2], [4, 1]].map(([a, b]) => ({ ten: `ao-vit-${a}-${b}`, a, b }));
/** Cành chim: a con lúc đầu, b con bay đi (trên cành còn a − b con). */
export const CANH_CHIM: CanhCong[] = [[6, 2], [7, 3], [5, 1], [8, 4], [4, 2], [6, 3]].map(([a, b]) => ({ ten: `canh-chim-${a}-${b}`, a, b }));
/** Hai giỏ trứng: giỏ trái a quả, giỏ phải b quả. */
export const HAI_GIO: CanhCong[] = [[5, 3], [4, 2], [6, 2], [3, 4], [2, 5], [6, 3]].map(([a, b]) => ({ ten: `hai-gio-${a}-${b}`, a, b }));
export type Canh3 = { ten: string; a: number; b: number; c: number };
/** Ao vịt ba nhóm: a con dưới ao, b con bờ trái, c con bờ phải đi xuống. */
export const AO_VIT_3: Canh3[] = [[3, 2, 1], [2, 2, 2], [4, 1, 2], [1, 3, 2], [2, 1, 3]].map(([a, b, c]) => ({ ten: `ao-vit-3-${a}-${b}-${c}`, a, b, c }));
/** Ba đĩa bánh từ trái sang phải. */
export const DIA_BANH: Canh3[] = [[2, 4, 3], [3, 1, 5], [4, 2, 1], [1, 5, 2], [5, 3, 4]].map(([a, b, c]) => ({ ten: `dia-banh-${a}-${b}-${c}`, a, b, c }));
const cap = (ds: number[][], tien: string): CanhCong[] => ds.map(([a, b]) => ({ ten: `${tien}-${a}-${b}`, a, b }));
/** Bụi hoa: a con ong đậu, b con bay đến. */
export const ONG_HOA = cap([[4, 3], [5, 2], [3, 4], [6, 2], [3, 3]], 'ong-hoa');
/** Nhảy dây: a bạn đang nhảy, b bạn chạy đến. */
export const NHAY_DAY = cap([[5, 4], [4, 3], [6, 2], [3, 3], [4, 2]], 'nhay-day');
/** Gà con: nhóm trái a con, nhóm phải b con. */
export const GA_CON = cap([[3, 4], [2, 5], [4, 4], [5, 2], [3, 3]], 'ga-con');
/** Bóng bay: lúc đầu a quả, b quả bay mất. */
export const BONG_BAY = cap([[10, 3], [8, 2], [9, 4], [7, 3], [10, 2]], 'bong-bay');
/** Chuối: a quả còn trên đĩa, b vỏ chuối (đã ăn b quả). */
export const CHUOI = cap([[6, 2], [5, 3], [4, 2], [7, 1], [3, 3]], 'chuoi');
/** Ổ trứng: a quả trứng, b quả đã nở thành gà con. */
export const TRUNG_NO = cap([[5, 2], [6, 3], [4, 1], [7, 2], [5, 3]], 'trung-no');
/** Kéo co: đội trái a bạn, đội phải b bạn, 1 bạn trọng tài. */
export const KEO_CO = cap([[4, 4], [3, 4], [4, 3], [3, 3], [5, 4]], 'keo-co');
/** Ếch nhảy: k lá sen ở giữa (ếch ở lá đầu, hoa ở lá cuối). */
export const NHAY_LA = [2, 3, 4, 5].map((k) => ({ ten: `ech-nhay-${k}`, k }));

/** Đồ vật cho câu "Đồ vật nào có dạng …" (khoá trùng DoVat trong tranh.ts). */
export const DO_VAT_EN: Record<string, { en: string; vi: string }> = {
  xucXac: { en: 'white dice (cube) with black dots', vi: 'con xúc xắc (khối lập phương)' },
  rubik: { en: 'colorful Rubik\'s cube', vi: 'khối rubik (khối lập phương)' },
  hopQua: { en: 'cube-shaped purple gift box with a red ribbon and bow', vi: 'hộp quà (khối lập phương)' },
  hopSua: { en: 'tall rectangular milk carton box', vi: 'hộp sữa (khối hộp chữ nhật)' },
  vienGach: { en: 'red clay brick', vi: 'viên gạch (khối hộp chữ nhật)' },
  hopKhan: { en: 'rectangular tissue box with a tissue sticking out of the top', vi: 'hộp khăn giấy (khối hộp chữ nhật)' },
  qua_bong: { en: 'round beach ball', vi: 'quả bóng (khối cầu)' },
  lonNuoc: { en: 'green soda can', vi: 'lon nước (khối trụ)' },
  quyenVo: { en: 'closed rectangular school notebook, flat front view', vi: 'quyển vở (hình chữ nhật)' },
  dongHo: { en: 'round wall clock, flat front view', vi: 'đồng hồ (hình tròn)' },
  banhPizza: { en: 'triangular slice of pizza, flat top view', vi: 'miếng bánh (hình tam giác)' },
  khungAnh: { en: 'square wooden picture frame, flat front view', vi: 'khung ảnh (hình vuông)' },
  bienBao: { en: 'triangular red and white warning road sign, flat front view', vi: 'biển báo (hình tam giác)' },
  cucTay: { en: 'rectangular pink and blue eraser, flat top view', vi: 'cục tẩy (hình chữ nhật)' },
};

const PHONG_CACH =
  'Children\'s math textbook illustration for 6-year-olds, flat cartoon style, soft pastel colors, clean bold dark outlines, plain white background, ' +
  'no text, no numbers, no letters. Every object is fully visible, clearly separated, not overlapping, same size, easy to count. Landscape 4:3.';

/** Câu lệnh vẽ cho từng ảnh (tiếng Anh cho AI vẽ chính xác hơn) kèm mô tả tiếng Việt để người kiểm đếm. */
export function danhSachPrompt(): { ten: string; dung: string; prompt: string; kiem: string }[] {
  const out: { ten: string; dung: string; prompt: string; kiem: string }[] = [];
  for (const x of GIO_TRUNG)
    out.push({ ten: x.ten, dung: 'Bài 5 – xem tranh viết phép tính cộng', kiem: `trong giỏ ${x.a} quả trứng, ngoài giỏ ${x.b} quả`, prompt: `A woven brown basket containing exactly ${x.a} white eggs (all eggs visible above the rim, in one or two neat rows), and exactly ${x.b} white eggs lying on the table next to the basket. Total ${x.a + x.b} eggs.` });
  for (const x of CAY_TAO)
    out.push({ ten: x.ten, dung: 'Bài 5 – xem tranh viết phép tính trừ (táo rụng)', kiem: `trên cây còn ${x.a} quả táo, ${x.b} quả đang rụng / đã rụng dưới gốc (lúc đầu ${x.a + x.b} quả)`, prompt: `A small green apple tree with exactly ${x.a} red apples still hanging on the tree (spread out, not touching), and exactly ${x.b} red apples that have just fallen from the tree to the grass below, with small motion lines showing them falling. Total ${x.a + x.b} apples.` });
  for (const x of AO_VIT)
    out.push({ ten: x.ten, dung: 'Bài 5 – xem tranh viết phép tính cộng', kiem: `dưới ao ${x.a} con vịt, trên bờ ${x.b} con đang đi xuống`, prompt: `A round blue pond with exactly ${x.a} yellow ducks swimming in it, and exactly ${x.b} yellow ducks walking on the grass bank toward the pond. Total ${x.a + x.b} ducks.` });
  for (const x of CANH_CHIM)
    out.push({ ten: x.ten, dung: 'Bài 5 – xem tranh viết phép tính trừ', kiem: `trên cành ${x.a - x.b} con chim đậu, ${x.b} con đang bay đi`, prompt: `A long horizontal tree branch with exactly ${x.a - x.b} small blue birds sitting on it, and exactly ${x.b} small blue birds flying away up into the sky (wings open). Total ${x.a} birds.` });
  for (const x of AO_VIT_3)
    out.push({ ten: x.ten, dung: 'Bài 5 – tranh ba nhóm, phép tính ba số', kiem: `dưới ao ${x.a} con vịt, bờ trái ${x.b} con, bờ phải ${x.c} con`, prompt: `A round blue pond in the middle with exactly ${x.a} yellow ducks swimming, exactly ${x.b} yellow ducks walking on the left bank toward the pond, and exactly ${x.c} yellow ducks walking on the right bank toward the pond. Total ${x.a + x.b + x.c} ducks.` });
  for (const x of ONG_HOA)
    out.push({ ten: x.ten, dung: 'Bài 5 – xem tranh viết phép tính cộng', kiem: `trên bụi hoa ${x.a} con ong, ${x.b} con đang bay đến`, prompt: `A round green flower bush with exactly ${x.a} cute striped bees sitting on top of the bush, and exactly ${x.b} cute striped bees flying toward the bush from the upper left. Total ${x.a + x.b} bees.` });
  for (const x of NHAY_DAY)
    out.push({ ten: x.ten, dung: 'Bài 5 – xem tranh viết phép tính cộng', kiem: `${x.a} bạn đang nhảy dây, ${x.b} bạn đang chạy đến`, prompt: `A school yard. Exactly ${x.a} young children stand in a row playing jump rope together under one long rope, and exactly ${x.b} more children run toward them from the right. Total ${x.a + x.b} children, all full body and fully visible.` });
  for (const x of GA_CON)
    out.push({ ten: x.ten, dung: 'Bài 5 – xem tranh viết phép tính cộng', kiem: `nhóm trái ${x.a} con gà con, nhóm phải ${x.b} con`, prompt: `Two separate groups of fluffy yellow baby chicks pecking grain on the ground: exactly ${x.a} chicks in the left group and exactly ${x.b} chicks in the right group, with a clear gap between the groups. Total ${x.a + x.b} chicks.` });
  for (const x of BONG_BAY)
    out.push({ ten: x.ten, dung: 'Bài 5 – xem tranh viết phép tính trừ', kiem: `bạn gái cầm ${x.a - x.b} quả bóng, ${x.b} quả đang bay mất (lúc đầu ${x.a} quả)`, prompt: `A little girl standing and holding the strings of exactly ${x.a - x.b} colorful balloons, while exactly ${x.b} other balloons have slipped away and float up into the sky on the right. Total ${x.a} balloons.` });
  for (const x of CHUOI)
    out.push({ ten: x.ten, dung: 'Bài 5 – xem tranh viết phép tính trừ', kiem: `trên đĩa ${x.a} quả chuối, bên cạnh ${x.b} vỏ chuối (lúc đầu ${x.a + x.b} quả)`, prompt: `A white oval plate with exactly ${x.a} single yellow bananas lying separately (not in a bunch), and next to the plate exactly ${x.b} empty peeled banana skins. ` });
  for (const x of TRUNG_NO)
    out.push({ ten: x.ten, dung: 'Bài 5 – xem tranh viết phép tính trừ', kiem: `ổ có ${x.a} quả trứng, ${x.b} quả đã nở thành gà con (còn ${x.a - x.b} quả chưa nở)`, prompt: `A straw nest with exactly ${x.a} eggs in one row: exactly ${x.a - x.b} whole white eggs and exactly ${x.b} hatched eggs, each with a yellow baby chick peeking out of a cracked shell.` });
  for (const x of KEO_CO)
    out.push({ ten: x.ten, dung: 'Bài 5 – tranh ba nhóm, phép tính ba số', kiem: `đội trái ${x.a} bạn, đội phải ${x.b} bạn, 1 bạn trọng tài ở giữa`, prompt: `Children playing tug of war with one long rope: exactly ${x.a} children in red shirts pulling on the left, exactly ${x.b} children in blue shirts pulling on the right, and exactly 1 child referee standing in the middle holding a small flag. Total ${x.a + x.b + 1} children, all full body and fully visible.` });
  for (const x of HAI_GIO)
    out.push({ ten: x.ten, dung: 'Bài 6 – viết hai phép cộng, hai phép trừ', kiem: `giỏ trái ${x.a} quả trứng, giỏ phải ${x.b} quả`, prompt: `Two identical round woven baskets side by side. The left basket holds exactly ${x.a} white eggs, the right basket holds exactly ${x.b} white eggs. All eggs clearly visible on top, not hidden by the rim.` });
  for (const x of DIA_BANH)
    out.push({ ten: x.ten, dung: 'Câu 8 – đĩa ở giữa có mấy cái bánh', kiem: `ba đĩa từ trái sang: ${x.a}, ${x.b}, ${x.c} cái bánh`, prompt: `Three white plates in a row from left to right. Left plate: exactly ${x.a} small pink cupcakes. Middle plate: exactly ${x.b} small pink cupcakes. Right plate: exactly ${x.c} small pink cupcakes. Cupcakes not stacked.` });
  for (const x of NHAY_LA)
    out.push({ ten: x.ten, dung: 'Câu 8 – ếch nhảy mấy bước', kiem: `ếch ở lá đầu, ${x.k} lá trống ở giữa, lá cuối có bông sen (tổng ${x.k + 2} lá)`, prompt: `A straight horizontal row of exactly ${x.k + 2} green lily pads on a blue pond, equally spaced. A cute green frog sits on the first (leftmost) lily pad, a pink lotus flower sits on the last (rightmost) lily pad, the ${x.k} lily pads in between are empty.` });
  for (const [k, mo] of Object.entries(DO_VAT_EN))
    out.push({ ten: `do-vat-${k}`, dung: 'Câu 4 – đồ vật nào có dạng hình / khối', kiem: mo.vi, prompt: `A single ${mo.en}, centered, front three-quarter view so its shape is obvious. Square 1:1.` });
  return out.map((x) => ({ ...x, prompt: `${x.prompt} ${PHONG_CACH}`.replace(' Landscape 4:3.', x.ten.startsWith('do-vat-') ? '' : ' Landscape 4:3.') }));
}
