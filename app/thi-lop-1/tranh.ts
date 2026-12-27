// Tranh cảnh tự vẽ (SVG) cho bài "Xem tranh rồi viết phép tính thích hợp" — kiểu tranh sách Toán 1:
// giỏ trứng, cây táo, ao vịt, cành chim… Mỗi hàm nhận số lượng, trả về chuỗi <svg> đầy đủ (có viewBox),
// vẽ đúng số vật cần đếm, không dùng ảnh ngoài hay emoji. Chỉ dùng chuỗi do code soạn đề sinh ra.

const NET = '#3b3024';
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" stroke="${NET}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

/** Xếp n vật vào các hàng (tối đa `moiHang` vật một hàng), trả toạ độ tâm. */
function xepHang(n: number, moiHang: number, x0: number, y0: number, dx: number, dy: number): [number, number][] {
  const hang = Math.ceil(n / moiHang);
  const out: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const h = Math.floor(i / moiHang);
    const trongHang = h === hang - 1 ? n - h * moiHang : moiHang;
    const lech = ((moiHang - trongHang) * dx) / 2;
    out.push([x0 + lech + (i % moiHang) * dx, y0 + h * dy]);
  }
  return out;
}

/* ─── Vật nhỏ ─── */
/** Quả trứng: đầu nhỏ hơi nhọn, có mảng tối bên phải và vết sáng. */
const trung = (x: number, y: number, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -14 C8 -14 12 -2 12 4 C12 11 7 15 0 15 C-7 15 -12 11 -12 4 C-12 -2 -8 -14 0 -14z" fill="#fff8e7"/>` +
  `<path d="M6 -8 C11 -2 11 8 4 13 C9 7 9 -2 6 -8z" fill="#f0dfbc" stroke="none"/><ellipse cx="-4.5" cy="-5" rx="2.6" ry="4" fill="#fff" stroke="none"/></g>`;
const tao = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="10" fill="#e8463b"/><path d="M${x} ${y - 10} l1 -6" fill="none"/><path d="M${x + 1} ${y - 14} q6 -5 10 0 q-6 4 -10 0z" fill="#5bb04a" stroke-width="1.5"/><circle cx="${x - 4}" cy="${y - 3}" r="2.5" fill="#fff" stroke="none" opacity=".7"/>`;
function vit(x: number, y: number, quay = 1) {
  const s = quay; // 1: quay sang phải, -1: quay sang trái
  return `<g transform="translate(${x} ${y}) scale(${s} 1)">
    <path d="M-20 2 q2 14 20 14 q18 0 22 -12 q-10 4 -16 -2 q-10 -8 -26 0z" fill="#ffd43b"/>
    <path d="M-8 4 q8 6 16 0" fill="none"/>
    <circle cx="10" cy="-12" r="9" fill="#ffd43b"/>
    <path d="M18 -13 l9 2 l-9 4z" fill="#f08c00"/>
    <circle cx="12" cy="-14" r="1.8" fill="${NET}" stroke="none"/>
  </g>`;
}
function chim(x: number, y: number, bay = false) {
  if (bay)
    return `<g transform="translate(${x} ${y})">
      <ellipse cx="0" cy="0" rx="11" ry="7" fill="#74c0fc"/>
      <path d="M-4 -3 q-6 -16 -16 -14 q6 8 8 16z" fill="#4dabf7"/>
      <path d="M2 -3 q8 -16 18 -12 q-8 6 -12 15z" fill="#4dabf7"/>
      <circle cx="11" cy="-4" r="5.5" fill="#74c0fc"/><path d="M16 -5 l6 2 l-6 2z" fill="#f08c00"/>
      <circle cx="12" cy="-5" r="1.3" fill="${NET}" stroke="none"/>
    </g>`;
  return `<g transform="translate(${x} ${y})">
    <ellipse cx="0" cy="-10" rx="11" ry="9" fill="#74c0fc"/>
    <path d="M-10 -8 l-9 6 l10 -1z" fill="#4dabf7"/>
    <path d="M-5 -10 q5 6 11 1" fill="none"/>
    <circle cx="8" cy="-19" r="6.5" fill="#74c0fc"/><path d="M14 -20 l7 2 l-7 2z" fill="#f08c00"/>
    <circle cx="9.5" cy="-20.5" r="1.4" fill="${NET}" stroke="none"/>
    <path d="M-2 -1 v4 M3 -1 v4" />
  </g>`;
}
const banh = (x: number, y: number) =>
  `<path d="M${x - 11} ${y + 6} v-9 q11 -12 22 0 v9z" fill="#f7c873"/><path d="M${x - 11} ${y - 3} q11 -12 22 0" fill="#f783ac"/><circle cx="${x}" cy="${y - 10}" r="3" fill="#e03131"/>`;
const muiTen = (x1: number, y1: number, x2: number, y2: number) => {
  const g = Math.atan2(y2 - y1, x2 - x1);
  const a = (d: number) => `${x2 - 10 * Math.cos(g + d)} ${y2 - 10 * Math.sin(g + d)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke-dasharray="5 5" fill="none"/><path d="M${a(0.45)} L${x2} ${y2} L${a(-0.45)}" fill="none"/>`;
};

/* ─── Tranh ─── */

/** Giỏ có `a` quả trứng, bên cạnh có thêm `b` quả trứng trên bàn (gộp → a + b). a ≤ 7, b ≤ 4. */
export function tranhGioTrung(a: number, b: number) {
  const ngoai = xepHang(b, 2, 205, 128, 30, -28).map(([x, y]) => trung(x, y, 1.15)).join('');
  return svg(260, 160, `<path d="M5 152 h250" fill="none" stroke="#ced4da"/>${gioTron(88, a)}${ngoai}`);
}

/** Cây táo có `a` quả trên cây và `b` quả rơi dưới gốc (gộp → a + b). a ≤ 8, b ≤ 4. */
export function tranhCayTao(a: number, b: number) {
  const tan = `<rect x="104" y="100" width="22" height="58" fill="#a0673a"/>
    <circle cx="115" cy="62" r="52" fill="#8fd16b"/><circle cx="72" cy="78" r="32" fill="#8fd16b"/><circle cx="158" cy="78" r="32" fill="#8fd16b"/>
    <path d="M70 100 q45 18 90 0" fill="none" stroke="#5c9e3f"/>`;
  const tren = xepHang(a, 4, 70, 48, 30, 32).map(([x, y]) => tao(x, y)).join('');
  // Quả rơi nằm hai bên gốc cây
  const viTri = [70, 160, 44, 186];
  const duoi = viTri.slice(0, b).map((x) => tao(x, 168)).join('');
  return svg(240, 185, `<path d="M5 178 h230" fill="none" stroke="#adb5bd"/>${tan}${tren}${duoi}`);
}

/** Vịt bơi trong ao: tối đa `moiHang` con một hàng, cách nhau 64 (vịt rộng khoảng 48), hai hàng cách nhau 44. */
function vitTrongAo(n: number, cx: number, y0: number, moiHang = 3) {
  const out: string[] = [];
  const hang = Math.ceil(n / moiHang);
  for (let h = 0; h < hang; h++) {
    const so = Math.min(moiHang, n - h * moiHang);
    for (let i = 0; i < so; i++) out.push(vit(cx - (64 * (so - 1)) / 2 + i * 64, y0 + h * 44, 1));
  }
  return out.join('');
}
const coBo = (x: number, y: number, w: number, h: number) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#d3f9d8" stroke="none"/>`;

/** Ao có `a` con vịt đang bơi, `b` con vịt trên bờ đi xuống ao (gộp → a + b). a ≤ 6, b ≤ 3. */
export function tranhAoVit(a: number, b: number) {
  const ao = `<ellipse cx="135" cy="130" rx="125" ry="56" fill="#a5d8ff"/><path d="M30 150 q10 -5 20 0 M215 158 q10 -5 20 0" fill="none" stroke="#4dabf7"/>`;
  const bo = Array.from({ length: b }, (_, i) => vit(326, 34 + i * 40, -1)).join('');
  return svg(370, 190, `${coBo(282, 8, 84, 40 + b * 40)}${ao}${vitTrongAo(a, 135, 108)}${bo}${muiTen(292, 60, 258, 92)}`);
}

/** Ao có `a` con vịt đang bơi, `b` con trên bờ trái và `c` con trên bờ phải đi xuống (gộp ba nhóm → a + b + c). a ≤ 4, b, c ≤ 3. */
export function tranhAoVit3(a: number, b: number, c: number) {
  const ao = `<ellipse cx="190" cy="134" rx="108" ry="54" fill="#a5d8ff"/>`;
  const trai = Array.from({ length: b }, (_, i) => vit(38, 34 + i * 40, 1)).join('');
  const phai = Array.from({ length: c }, (_, i) => vit(342, 34 + i * 40, -1)).join('');
  return svg(380, 190, `${coBo(4, 8, 76, 40 + b * 40)}${coBo(300, 8, 76, 40 + c * 40)}${ao}${vitTrongAo(a, 190, 112, 2)}${trai}${phai}${muiTen(84, 66, 116, 98)}${muiTen(296, 66, 264, 98)}`);
}

/** Cành cây có `a` con chim, trong đó `b` con bay đi (bớt → a − b). a ≤ 8, b ≤ 4, a − b ≤ 6. */
export function tranhCanhChim(a: number, b: number) {
  const o = a - b;
  const W = Math.max(330, 40 + o * 46);
  const canh = `<path d="M0 124 q${W / 2} -14 ${W} 4" fill="none" stroke="#8a5a2b" stroke-width="8"/><path d="M${W - 70} 120 q20 -18 40 -16 q-14 14 -40 16z" fill="#8fd16b"/>`;
  // Chim đậu cách nhau 46 (thân chim rộng khoảng 40) để không chồng lên nhau
  const dau = Array.from({ length: o }, (_, i) => chim(30 + i * 46, 120)).join('');
  // Chim bay: hai hàng so le phía trên bên phải, nằm gọn trong khung
  const bay = Array.from({ length: b }, (_, i) => chim(W - 150 + (i % 3) * 52 + (i >= 3 ? 26 : 0), 28 + (i >= 3 ? 40 : (i % 2) * 12), true)).join('');
  return svg(W, 140, `${canh}${dau}${bay}${b ? muiTen(W - 200, 80, W - 172, 48) : ''}`);
}

/** Ba đĩa bánh xếp hàng ngang (câu "đĩa ở giữa có mấy cái bánh"): bánh xếp hai hàng so le, không chồng lên nhau. */
export function tranhDiaBanh(so: [number, number, number]) {
  const dia = (cx: number, n: number) => {
    const duoi = Math.min(3, n);
    const tren = n - duoi;
    const xs = (k: number) => Array.from({ length: k }, (_, i) => cx - (28 * (k - 1)) / 2 + i * 28);
    return `<ellipse cx="${cx}" cy="96" rx="52" ry="13" fill="#f1f3f5"/><ellipse cx="${cx}" cy="94" rx="38" ry="7" fill="none" stroke="#ced4da"/>` +
      xs(tren).map((x) => banh(x, 58)).join('') + xs(duoi).map((x) => banh(x, 86)).join('');
  };
  return svg(345, 118, so.map((n, i) => dia(60 + i * 112, n)).join(''));
}

/** Cỡ các hàng trứng từ dưới lên, mỗi hàng trên ít hơn hàng dưới để đặt vào khe: 5 → [3, 2], 6 → [3, 2, 1]. */
const HANG_TRUNG: Record<number, number[]> = { 0: [], 1: [1], 2: [2], 3: [2, 1], 4: [3, 1], 5: [3, 2], 6: [3, 2, 1], 7: [4, 3] };
/** Giỏ tròn đan (viền tết, lớp rơm) đựng `n` quả trứng xếp thành đống; miệng giỏ ở độ cao Y. */
function gioTron(cx: number, n: number, Y = 92) {
  const W = 70;
  const hang: [number, number][][] = [];
  (HANG_TRUNG[n] ?? [n]).forEach((so, i) => {
    const y = Y - 17 - i * 23;
    if (i === 0) hang.push(xepHang(so, so, cx - 28 * ((so - 1) / 2), y, 28, 0));
    // Hàng trên nằm ở khe giữa hai quả hàng dưới
    else hang.push(hang[i - 1].slice(0, so).map(([x]) => [x + 14, y] as [number, number]));
  });
  const rom = Array.from({ length: 9 }, (_, i) => `<path d="M${cx - 56 + i * 14} ${Y + 1} q6 -9 13 -2" fill="none" stroke="#e0b44a" stroke-width="2.2"/>`).join('');
  const tet = Array.from({ length: 14 }, (_, i) => {
    const g = Math.PI * (i / 13);
    const x = (cx - W * Math.cos(g)).toFixed(1);
    const y = (Y + 9 * Math.sin(g)).toFixed(1);
    return `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" fill="#b07a3e" stroke="#6b4423" stroke-width="1.6" transform="rotate(${i % 2 ? 25 : -25} ${x} ${y})"/>`;
  }).join('');
  const nan = [-44, -22, 0, 22, 44].map((d) => `<path d="M${cx + d} ${Y + 6} Q${cx + d * 1.05} ${Y + 32} ${cx + d * 0.7} ${Y + 50}" fill="none" stroke="#a8743c" stroke-width="2"/>`).join('');
  const dai = [Y + 22, Y + 38].map((y, i) => `<path d="M${cx - W + 8 + i * 10} ${y} Q${cx} ${y + 12 - i * 2} ${cx + W - 8 - i * 10} ${y}" fill="none" stroke="#8a5a2b" stroke-width="3"/>`).join('');
  return `<ellipse cx="${cx}" cy="${Y + 60}" rx="62" ry="7" fill="#e9ecef" stroke="none"/>
    <ellipse cx="${cx}" cy="${Y}" rx="${W - 4}" ry="9" fill="#7a4e26"/>${rom}
    ${hang.flat().map(([x, y]) => trung(x, y, 1.15)).join('')}
    <path d="M${cx - W} ${Y} Q${cx - W + 4} ${Y + 58} ${cx} ${Y + 58} Q${cx + W - 4} ${Y + 58} ${cx + W} ${Y}" fill="#d9a066"/>
    ${nan}${dai}${tet}`;
}

/** Hai giỏ tròn đựng trứng: giỏ trái `a` quả, giỏ phải `b` quả (viết 2 phép cộng, 2 phép trừ). a, b ≤ 7. */
export function tranhHaiGio(a: number, b: number) {
  return svg(320, 160, gioTron(80, a) + gioTron(240, b));
}

export type KieuHinh = 'vuong' | 'tron' | 'tamgiac' | 'chunhat';
/** Dãy hình lặp lại, ô `an` để trống có dấu "?" (câu "Chọn hình còn thiếu"). */
export function tranhDayHinh(day: KieuHinh[], an: number) {
  const ve = (k: KieuHinh, x: number) => {
    const y = 30;
    if (k === 'vuong') return `<rect x="${x - 15}" y="${y - 15}" width="30" height="30" fill="#a5d8ff"/>`;
    if (k === 'tron') return `<circle cx="${x}" cy="${y}" r="16" fill="#ffe066"/>`;
    if (k === 'tamgiac') return `<path d="M${x} ${y - 17} L${x + 18} ${y + 15} L${x - 18} ${y + 15}z" fill="#ffa8a8"/>`;
    return `<rect x="${x - 20}" y="${y - 11}" width="40" height="22" fill="#b2f2bb"/>`;
  };
  const body = day
    .map((k, i) => {
      const x = 30 + i * 48;
      return i === an
        ? `<rect x="${x - 19}" y="11" width="38" height="38" fill="#fff" stroke-dasharray="4 4"/><text x="${x}" y="38" font-size="24" text-anchor="middle" stroke="none" fill="${NET}" font-family="serif">?</text>`
        : ve(k, x);
    })
    .join('');
  return svg(day.length * 48 + 12, 60, body);
}

/* ─── Đồ vật có dạng hình / khối (câu "Đồ vật nào có dạng …?") ─── */
export type DoVat = 'xucXac' | 'rubik' | 'hopSua' | 'vienGach' | 'qua_bong' | 'lonNuoc' | 'quyenVo' | 'dongHo' | 'banhPizza' | 'khungAnh' | 'bienBao' | 'cucTay';
/** Tên đồ vật và hình / khối của nó. */
export const DO_VAT: Record<DoVat, { ten: string; dang: 'lapphuong' | 'hop' | 'cau' | 'tru' | 'chunhat' | 'tron' | 'tamgiac' | 'vuong' }> = {
  xucXac: { ten: 'con xúc xắc', dang: 'lapphuong' },
  rubik: { ten: 'khối rubik', dang: 'lapphuong' },
  hopSua: { ten: 'hộp sữa', dang: 'hop' },
  vienGach: { ten: 'viên gạch', dang: 'hop' },
  qua_bong: { ten: 'quả bóng', dang: 'cau' },
  lonNuoc: { ten: 'lon nước', dang: 'tru' },
  quyenVo: { ten: 'quyển vở', dang: 'chunhat' },
  dongHo: { ten: 'chiếc đồng hồ', dang: 'tron' },
  banhPizza: { ten: 'miếng bánh', dang: 'tamgiac' },
  khungAnh: { ten: 'khung ảnh', dang: 'vuong' },
  bienBao: { ten: 'biển báo', dang: 'tamgiac' },
  cucTay: { ten: 'cục tẩy', dang: 'chunhat' },
};
/** Khối hộp vẽ phối cảnh: góc trước-dưới-trái (x, y), rộng w, cao h, sâu d. */
const khoi = (x: number, y: number, w: number, h: number, d: number, mau: string) =>
  `<path d="M${x} ${y} h${w} v${-h} h${-w}z" fill="${mau}"/><path d="M${x} ${y - h} l${d} ${-d} h${w} l${-d} ${d}z" fill="#fff" opacity=".85"/><path d="M${x} ${y - h} l${d} ${-d} h${w} l${-d} ${d}z" fill="${mau}" opacity=".55"/><path d="M${x + w} ${y} l${d} ${-d} v${-h} l${-d} ${d}z" fill="${mau}" opacity=".75"/>`;
function veDoVat(k: DoVat, cx: number, cy: number) {
  switch (k) {
    case 'xucXac':
      return `${khoi(cx - 26, cy + 26, 44, 44, 14, '#fff')}${[[-14, 4], [-4, 14], [6, -6], [6, 14], [-14, -6]].map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="3" fill="${NET}" stroke="none"/>`).join('')}`;
    case 'rubik':
      return `${khoi(cx - 26, cy + 26, 44, 44, 14, '#ff8787')}<path d="M${cx - 11} ${cy + 26} v-44 M${cx + 4} ${cy + 26} v-44 M${cx - 26} ${cy + 11} h44 M${cx - 26} ${cy - 4} h44" fill="none"/>`;
    case 'hopSua':
      return `${khoi(cx - 18, cy + 34, 30, 60, 12, '#74c0fc')}<path d="M${cx - 12} ${cy} h18" stroke-width="3" fill="none"/><text x="${cx - 3}" y="${cy + 18}" font-size="10" text-anchor="middle" stroke="none" fill="#fff" font-family="sans-serif">SỮA</text>`;
    case 'vienGach':
      return khoi(cx - 34, cy + 18, 58, 26, 14, '#e8590c');
    case 'qua_bong':
      return `<circle cx="${cx}" cy="${cy}" r="30" fill="#ffe066"/><path d="M${cx - 30} ${cy} q30 -16 60 0 M${cx} ${cy - 30} q-16 30 0 60" fill="none" stroke="#e8590c"/>`;
    case 'lonNuoc':
      return `<path d="M${cx - 20} ${cy - 26} v52 a20 7 0 0 0 40 0 v-52" fill="#69db7c"/><ellipse cx="${cx}" cy="${cy - 26}" rx="20" ry="7" fill="#d3f9d8"/>`;
    case 'quyenVo':
      return `<rect x="${cx - 24}" y="${cy - 32}" width="48" height="64" fill="#91a7ff"/><rect x="${cx - 14}" y="${cy - 18}" width="28" height="12" fill="#fff"/><path d="M${cx - 18} ${cy - 32} v64" fill="none"/>`;
    case 'dongHo':
      return `<circle cx="${cx}" cy="${cy}" r="30" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="25" fill="none"/><path d="M${cx} ${cy} v-16 M${cx} ${cy} l12 6" fill="none" stroke-width="3"/>`;
    case 'banhPizza':
      return `<path d="M${cx} ${cy + 30} L${cx - 30} ${cy - 26} L${cx + 30} ${cy - 26}z" fill="#ffd43b"/><path d="M${cx - 30} ${cy - 26} L${cx + 30} ${cy - 26}" stroke="#c0803a" stroke-width="7"/>${[[-8, -10], [8, -4], [-2, 8]].map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="4" fill="#e03131"/>`).join('')}`;
    case 'khungAnh':
      return `<rect x="${cx - 30}" y="${cy - 30}" width="60" height="60" fill="#c98a4b"/><rect x="${cx - 20}" y="${cy - 20}" width="40" height="40" fill="#a5d8ff"/><path d="M${cx - 20} ${cy + 20} l14 -16 l10 10 l8 -8 l8 14z" fill="#8fd16b"/>`;
    case 'bienBao':
      return `<path d="M${cx} ${cy + 18} v20" stroke-width="4"/><path d="M${cx} ${cy - 34} L${cx + 30} ${cy + 18} L${cx - 30} ${cy + 18}z" fill="#fff" stroke="#e03131" stroke-width="6"/><text x="${cx}" y="${cy + 10}" font-size="24" text-anchor="middle" stroke="none" fill="${NET}" font-family="sans-serif">!</text>`;
    default:
      return `<rect x="${cx - 30}" y="${cy - 14}" width="60" height="28" rx="4" fill="#fcc2d7"/><rect x="${cx - 30}" y="${cy - 14}" width="22" height="28" rx="4" fill="#4dabf7"/>`;
  }
}
/** Ba đồ vật cạnh nhau, tên đồ vật ghi bên dưới. */
export function tranhBaDoVat(ds: DoVat[]) {
  return svg(330, 120, ds.map((k, i) => `${veDoVat(k, 55 + i * 110, 52)}<text x="${55 + i * 110}" y="114" font-size="14" text-anchor="middle" stroke="none" fill="${NET}" font-family="serif">${DO_VAT[k].ten}</text>`).join(''));
}

/* ─── Mảnh ghép còn thiếu ─── */
export type Manh = [number, number][];
const O = 28;
const veManh = (m: Manh, x: number, y: number, mau: string) => m.map(([c, h]) => `<rect x="${x + c * O}" y="${y + h * O}" width="${O}" height="${O}" fill="${mau}"/>`).join('');
/** Hình vuông 3 × 3 ô thiếu mảnh `thieu` (vẽ nét đứt), bên phải là ba mảnh A, B, C. */
export function tranhManhGhep(thieu: Manh, lua: Manh[]) {
  const coThieu = (c: number, h: number) => thieu.some(([a, b]) => a === c && b === h);
  let body = '';
  for (let h = 0; h < 3; h++)
    for (let c = 0; c < 3; c++)
      body += coThieu(c, h)
        ? `<rect x="${10 + c * O}" y="${16 + h * O}" width="${O}" height="${O}" fill="#fff" stroke-dasharray="4 3"/>`
        : `<rect x="${10 + c * O}" y="${16 + h * O}" width="${O}" height="${O}" fill="#ffd8a8"/>`;
  lua.forEach((m, i) => {
    const x = 125 + i * 95;
    body += veManh(m, x, 16, '#ffd8a8') + `<text x="${x + 10}" y="118" font-size="16" font-weight="bold" stroke="none" fill="${NET}" font-family="serif">${'ABC'[i]}</text>`;
  });
  return svg(410, 125, body);
}

/* ─── Cân thăng bằng ─── */
export type HinhNho = HinhSo;
/** Phóng to / thu nhỏ một hình quanh (x, y), giữ nét vẽ dày 2. */
const phong = (x: number, y: number, k: number, ve: string) => `<g transform="translate(${x} ${y}) scale(${k})" stroke-width="${2 / k}">${ve}</g>`;
/** Cân thăng bằng: bên trái một quả táo to, bên phải các hình (tối đa 3 hình một hàng, hàng sau chồng lên trên). */
export function tranhCan(phai: HinhNho[]) {
  const dia = (cx: number) => `<path d="M${cx} 40 L${cx - 48} 140 M${cx} 40 L${cx + 48} 140" fill="none" stroke="#868e96" stroke-width="2.5"/><path d="M${cx - 56} 140 h112 l-12 14 h-88z" fill="#dee2e6"/>`;
  const hang = [phai.slice(0, 3), phai.slice(3)];
  const hinhs = hang.map((h, r) => h.map((k, i) => phong(260 - ((h.length - 1) * 34) / 2 + i * 34, 124 - r * 32, 0.85, hinhTo(k, 0, 0))).join('')).join('');
  return svg(320, 200, `<path d="M160 40 v140" stroke-width="6"/><path d="M128 192 h64 l-32 -20z" fill="#adb5bd"/>${dia(60)}${dia(260)}<path d="M50 40 h220" stroke-width="7"/><circle cx="160" cy="40" r="6" fill="${NET}"/>${phong(60, 122, 2, tao(0, 0))}${hinhs}`);
}
/** Bảng giá trị các hình: □ = 2   △ = 3   ○ = 1 (hình to, có màu). */
export function tranhGiaHinh(gia: [HinhNho, number][]) {
  const body = gia.map(([k, v], i) => `${hinhTo(k, 30 + i * 130, 26)}<text x="${76 + i * 130}" y="38" font-size="32" text-anchor="middle" stroke="none" fill="${NET}" font-family="serif" font-weight="bold">= ${v}</text>`).join('');
  return svg(gia.length * 130, 52, body);
}

/* ─── Ếch nhảy lá sen ─── */
/** Ếch ở lá đầu, `k` lá sen phía trước, lá cuối có bông hoa: ếch nhảy mỗi bước sang một lá. */
export function tranhNhayLa(k: number) {
  const W = 50 + (k + 1) * 52;
  const la = (x: number) => `<ellipse cx="${x}" cy="62" rx="22" ry="10" fill="#8fd16b"/><path d="M${x} 62 l14 -6" stroke="#5c9e3f" fill="none"/>`;
  const ech = (x: number) => `<ellipse cx="${x}" cy="50" rx="14" ry="10" fill="#69db7c"/><circle cx="${x - 6}" cy="40" r="5" fill="#fff"/><circle cx="${x + 6}" cy="40" r="5" fill="#fff"/><circle cx="${x - 6}" cy="40" r="2" fill="${NET}" stroke="none"/><circle cx="${x + 6}" cy="40" r="2" fill="${NET}" stroke="none"/><path d="M${x - 5} 53 q5 4 10 0" fill="none"/>`;
  const hoa = (x: number) => `${[0, 72, 144, 216, 288].map((g) => `<ellipse cx="${x}" cy="44" rx="5" ry="11" fill="#fcc2d7" transform="rotate(${g} ${x} 50)"/>`).join('')}<circle cx="${x}" cy="50" r="4" fill="#ffd43b"/>`;
  let body = `<rect x="0" y="40" width="${W}" height="40" fill="#d0ebff" stroke="none"/>`;
  for (let i = 0; i <= k + 1; i++) body += la(30 + i * 52);
  body += ech(30) + hoa(30 + (k + 1) * 52);
  return svg(W + 10, 82, body);
}

/* ─── Chữ thập 5 ô (tổng hàng ngang = tổng cột dọc) ─── */
/** o = [trên, trái, giữa, phải, dưới]; null là ô trống (vẽ "?"). */
export function tranhChuThap(o: (number | null)[]) {
  const vt: [number, number][] = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]];
  return svg(140, 140, vt.map(([c, h], i) => `<rect x="${10 + c * 40}" y="${10 + h * 40}" width="40" height="40" fill="${o[i] === null ? '#fff' : '#fff3bf'}"/><text x="${30 + c * 40}" y="${38 + h * 40}" font-size="20" text-anchor="middle" stroke="none" fill="${NET}" font-family="serif">${o[i] ?? '?'}</text>`).join(''));
}

/* ─── Hình ghép để đếm thêm ─── */
/** Tam giác lớn chia 4 tam giác nhỏ bằng cách nối trung điểm ba cạnh: 4 nhỏ + 1 lớn = 5. */
export function tamGiacBon() {
  return svg(200, 170, `<path d="M100 10 L190 160 L10 160z" fill="#fff"/><path d="M55 85 L145 85 L100 160z" fill="#dee2e6"/>`);
}
/** Lưới 2 hàng × 3 cột ô vuông: 6 ô nhỏ + 2 hình vuông 2 × 2 = 8. */
export function luoiHaiBa() {
  let b = '';
  for (let h = 0; h < 2; h++) for (let c = 0; c < 3; c++) b += `<rect x="${10 + c * 50}" y="${10 + h * 50}" width="50" height="50" fill="${(h + c) % 2 ? '#e9ecef' : '#fff'}"/>`;
  return svg(170, 120, b);
}


/* ─── Phép tính bằng hình (hình giống nhau là cùng một số) ─── */
export type HinhSo = 'tron' | 'tamgiac' | 'vuong';
const hinhTo = (k: HinhSo, x: number, y: number) =>
  k === 'tron'
    ? `<circle cx="${x}" cy="${y}" r="17" fill="#ffd43b"/>`
    : k === 'tamgiac'
      ? `<path d="M${x} ${y - 19} L${x + 20} ${y + 16} L${x - 20} ${y + 16}z" fill="#ff8787"/>`
      : `<rect x="${x - 17}" y="${y - 17}" width="34" height="34" rx="3" fill="#74c0fc"/>`;
/** Một dòng phép tính: phần tử là hình, dấu ("+", "−", "=") hoặc số. */
export function tranhPhepHinh(dong: (HinhSo | string)[]) {
  let x = 24;
  const body = dong
    .map((t) => {
      const out = t === 'tron' || t === 'tamgiac' || t === 'vuong'
        ? hinhTo(t, x, 26)
        : `<text x="${x}" y="38" font-size="32" text-anchor="middle" stroke="none" fill="${NET}" font-family="serif" font-weight="bold">${t}</text>`;
      x += t.length > 1 && !['tron', 'tamgiac', 'vuong'].includes(t) ? 40 : 46;
      return out;
    })
    .join('');
  return svg(x, 52, body);
}
/** Một hình đứng riêng (dòng trả lời "○ = ☐"). */
export const tranhMotHinh = (k: HinhSo) => svg(48, 48, hinhTo(k, 24, 24));
