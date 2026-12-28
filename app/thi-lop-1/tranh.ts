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

/** Giỏ có `a` quả trứng, `b` quả trứng trên bàn sắp bỏ thêm vào giỏ (mũi tên; gộp → a + b). a ≤ 7, b ≤ 4. */
export function tranhGioTrung(a: number, b: number) {
  const ngoai = xepHang(b, 2, 205, 128, 30, -28).map(([x, y]) => trung(x, y, 1.15)).join('');
  // Mũi tên từ trứng trên bàn về giỏ: bỏ thêm vào giỏ (gộp → cộng)
  return svg(260, 160, `<path d="M5 152 h250" fill="none" stroke="#ced4da"/>${gioTron(88, a)}${ngoai}${muiTen(200, 62, 160, 76)}`);
}

/** Cây táo lúc đầu có a + b quả, `b` quả rụng xuống gốc, trên cây còn `a` quả (bớt → (a + b) − b = a). a ≤ 8, b ≤ 4. */
export function tranhCayTao(a: number, b: number) {
  const tan = `<rect x="104" y="100" width="22" height="58" fill="#a0673a"/>
    <circle cx="115" cy="62" r="52" fill="#8fd16b"/><circle cx="72" cy="78" r="32" fill="#8fd16b"/><circle cx="158" cy="78" r="32" fill="#8fd16b"/>
    <path d="M70 100 q45 18 90 0" fill="none" stroke="#5c9e3f"/>`;
  const tren = xepHang(a, 4, 70, 48, 30, 32).map(([x, y]) => tao(x, y)).join('');
  // Quả rơi nằm hai bên gốc cây
  const viTri = [70, 160, 44, 186];
  const duoi = viTri.slice(0, b).map((x) => tao(x, 168)).join('');
  // Mũi tên đứt từ tán xuống từng quả: táo rụng (bớt) chứ không phải thêm vào
  const roi = viTri.slice(0, b).map((x) => muiTen(x, 116, x, 148)).join('');
  return svg(240, 185, `<path d="M5 178 h230" fill="none" stroke="#adb5bd"/>${tan}${tren}${roi}${duoi}`);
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
export type DoVat = 'xucXac' | 'rubik' | 'hopQua' | 'hopSua' | 'vienGach' | 'hopKhan' | 'qua_bong' | 'lonNuoc' | 'quyenVo' | 'dongHo' | 'banhPizza' | 'khungAnh' | 'bienBao' | 'cucTay';
/** Tên đồ vật và hình / khối của nó. */
export const DO_VAT: Record<DoVat, { ten: string; dang: 'lapphuong' | 'hop' | 'cau' | 'tru' | 'chunhat' | 'tron' | 'tamgiac' | 'vuong' }> = {
  xucXac: { ten: 'con xúc xắc', dang: 'lapphuong' },
  rubik: { ten: 'khối rubik', dang: 'lapphuong' },
  hopQua: { ten: 'hộp quà', dang: 'lapphuong' },
  hopSua: { ten: 'hộp sữa', dang: 'hop' },
  vienGach: { ten: 'viên gạch', dang: 'hop' },
  hopKhan: { ten: 'hộp khăn giấy', dang: 'hop' },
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
    case 'hopQua':
      return `${khoi(cx - 26, cy + 26, 44, 44, 14, '#b197fc')}<path d="M${cx - 4} ${cy + 26} v-44 l14 -14 M${cx - 26} ${cy + 4} h44 l14 -14" fill="none" stroke="#fa5252" stroke-width="5"/><path d="M${cx + 3} ${cy - 25} q-12 -14 -14 -2z M${cx + 3} ${cy - 25} q12 -14 14 -2z" fill="#fa5252" stroke-width="1.5"/>`;
    case 'hopKhan':
      return `${khoi(cx - 34, cy + 20, 56, 30, 16, '#63e6be')}<path d="M${cx - 10} ${cy - 18} q8 -18 18 -6 q6 -12 12 0 q-14 8 -30 6z" fill="#fff"/>`;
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

/** SVG thành đường ảnh data: để dùng trong ô nối (ItemView chỉ nhận ảnh). */
const thanhAnh = (x: string) => `data:image/svg+xml;utf8,${encodeURIComponent(x)}`;
/** Một đồ vật kèm tên bên dưới (ô nối). */
export const anhDoVat = (k: DoVat) => thanhAnh(svg(120, 120, `${phong(60, 50, 1.2, veDoVat(k, 0, 0))}<text x="60" y="114" font-size="17" text-anchor="middle" stroke="none" fill="${NET}" font-family="serif">${DO_VAT[k].ten}</text>`));
/** Khối lập phương / khối hộp chữ nhật vẽ trơn màu xám (ô nối), tên khối bên dưới. */
export const anhKhoi = (k: 'lapphuong' | 'hop') =>
  thanhAnh(svg(160, 120, `${k === 'lapphuong' ? khoi(46, 88, 56, 56, 18, '#ced4da') : khoi(18, 84, 104, 44, 20, '#ced4da')}<text x="80" y="114" font-size="17" text-anchor="middle" stroke="none" fill="${NET}" font-family="serif">${k === 'lapphuong' ? 'khối lập phương' : 'khối hộp chữ nhật'}</text>`));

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

/* ─── Tranh người, ong, bóng bay, chuối, gà con, trứng nở (Bài 5 "xem tranh viết phép tính") ─── */
type Tay = 'xuong' | 'truoc' | 'len';
/** Một bạn nhỏ, chân chạm đất tại (x, y), cao khoảng 62. quay = −1 thì quay sang trái; chay = dáng đang chạy. */
function be(x: number, y: number, ao: string, o: { tay?: Tay; quay?: number; chay?: boolean; gai?: boolean } = {}) {
  const { tay = 'xuong', quay = 1, chay = false, gai = false } = o;
  const chan = chay ? 'M-3 -16 l-8 16 M3 -16 l9 14' : 'M-5 -16 v16 M5 -16 v16';
  const than = gai ? 'M-14 -14 h28 l-7 -22 h-14z' : 'M-11 -14 h22 l-2 -22 h-18z';
  const canh = tay === 'truoc' ? 'M-8 -32 l18 4 M8 -32 l10 4' : tay === 'len' ? 'M-9 -32 l-8 13 M9 -33 l8 -16' : chay ? 'M-9 -32 l-10 8 M9 -32 l10 -6' : 'M-9 -32 l-8 13 M9 -32 l8 13';
  const toc = gai
    ? `<path d="M-12 -45 q0 -15 12 -15 q12 0 12 15 q-4 -7 -12 -8 q-8 1 -12 8z" fill="#5c3d2e"/><circle cx="-12" cy="-46" r="4" fill="#5c3d2e"/><circle cx="12" cy="-46" r="4" fill="#5c3d2e"/>`
    : `<path d="M-11 -47 q0 -13 11 -13 q11 0 11 13 q-5 -6 -11 -6 q-6 0 -11 6z" fill="${NET}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${quay} 1)"><path d="${chan}" stroke-width="3.5" fill="none"/><path d="${canh}" stroke-width="3.5" fill="none"/><path d="${than}" fill="${ao}"/>` +
    `<circle cx="0" cy="-46" r="11" fill="#ffd8a8"/>${toc}<circle cx="2" cy="-46" r="1.4" fill="${NET}" stroke="none"/><circle cx="7" cy="-46" r="1.4" fill="${NET}" stroke="none"/><path d="M2 -41 q3 2 6 0" fill="none" stroke-width="1.5"/></g>`;
}
const MAU_AO = ['#ff8787', '#74c0fc', '#8ce99a', '#ffd43b', '#da77f2', '#ffa94d'];
const dat = (w: number, y: number) => `<path d="M6 ${y} H${w - 6}" stroke="#8ce99a" stroke-width="5"/>`;

/** `a` bạn đang nhảy dây (đứng dưới vòng dây), `b` bạn chạy đến (gộp → a + b). a ≤ 6, b ≤ 4. */
export function tranhNhayDay(a: number, b: number) {
  const D = 40;
  const x0 = 30;
  const xb = x0 + a * D + 46;
  const W = xb + b * D + 6;
  const nhay = Array.from({ length: a }, (_, i) => be(x0 + i * D, 176, MAU_AO[i % 6], { gai: i % 2 === 1, tay: 'len' })).join('');
  const day = `<path d="M${x0 - 4} 128 Q${x0 + ((a - 1) * D) / 2} 20 ${x0 + (a - 1) * D + 12} 128" fill="none" stroke="#e8590c" stroke-width="3"/>`;
  const den = Array.from({ length: b }, (_, i) => be(xb + i * D, 176, MAU_AO[(i + 3) % 6], { chay: true, quay: -1, gai: i % 2 === 0 })).join('');
  return svg(W, 190, `${dat(W, 178)}${day}${nhay}${den}${muiTen(xb - 4, 92, xb - 34, 92)}`);
}

/** Kéo co: đội trái `a` bạn, đội phải `b` bạn, ở giữa 1 bạn trọng tài cầm cờ (gộp ba nhóm → a + b + 1). a, b ≤ 5. */
export function tranhKeoCo(a: number, b: number) {
  const D = 34;
  const xa = 24;
  const tt = xa + (a - 1) * D + 62;
  const xb = tt + 62;
  const W = xb + (b - 1) * D + 30;
  const trai = Array.from({ length: a }, (_, i) => be(xa + i * D, 176, '#ff8787', { tay: 'truoc' })).join('');
  const phai = Array.from({ length: b }, (_, i) => be(xb + i * D, 176, '#74c0fc', { tay: 'truoc', quay: -1 })).join('');
  const trongTai = `${be(tt, 150, '#f1f3f5', { tay: 'len' })}<path d="M${tt + 17} 101 v-22" stroke-width="2.5"/><path d="M${tt + 17} 79 h16 l-4 6 l4 6 h-16z" fill="#fa5252"/>`;
  const day = `<path d="M${xa - 6} 146 H${xb + (b - 1) * D + 16}" stroke="#c08a50" stroke-width="5"/><path d="M${tt} 140 v12" stroke="#fa5252" stroke-width="6"/>`;
  return svg(W, 190, `${dat(W, 178)}${trongTai}${day}${trai}${phai}`);
}

const ong = (x: number, y: number, quay = 1) =>
  `<g transform="translate(${x} ${y}) scale(${quay} 1)"><ellipse cx="-4" cy="-12" rx="6" ry="9" fill="#e7f5ff" transform="rotate(-20 -4 -12)"/><ellipse cx="4" cy="-12" rx="6" ry="9" fill="#e7f5ff" transform="rotate(20 4 -12)"/>` +
  `<path d="M-14 0 l-5 0" /><ellipse cx="0" cy="0" rx="13" ry="9" fill="#ffd43b"/><path d="M-5 -8 v16 M2 -9 v18" stroke-width="3.5"/><circle cx="14" cy="-2" r="6" fill="${NET}"/><circle cx="16" cy="-4" r="1.6" fill="#fff" stroke="none"/></g>`;
const hoa = (x: number, y: number, mau: string) =>
  [0, 72, 144, 216, 288].map((g) => `<circle cx="${x + 7 * Math.cos((g * Math.PI) / 180)}" cy="${y + 7 * Math.sin((g * Math.PI) / 180)}" r="5" fill="${mau}" stroke-width="1.5"/>`).join('') + `<circle cx="${x}" cy="${y}" r="4" fill="#ffd43b" stroke-width="1.5"/>`;

/** Bụi hoa có `a` con ong đậu, `b` con ong đang bay đến (gộp → a + b). a ≤ 6, b ≤ 4. */
export function tranhOngHoa(a: number, b: number) {
  const bui = `<path d="M96 186 q-14 -40 22 -48 q4 -30 40 -24 q20 -24 52 -4 q36 -6 40 26 q30 10 22 50z" fill="#69db7c"/>`;
  const hoas = [[118, 180], [166, 182], [214, 182], [262, 180]].map(([x, y], i) => hoa(x, y, ['#f783ac', '#ffffff', '#da77f2'][i % 3])).join('');
  const dau = xepHang(a, 3, 140, 118, 52, 40).map(([x, y]) => ong(x, y, -1)).join('');
  const bay = Array.from({ length: b }, (_, i) => ong(34 + (i % 2) * 48, 30 + Math.floor(i / 2) * 44 + (i % 2) * 14, 1)).join('');
  return svg(300, 192, `${bui}${hoas}${dau}${bay}${muiTen(104, 74, 132, 96)}`);
}

const bong = (x: number, y: number, mau: string) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="13" fill="${mau}"/><path d="M${x - 3} ${y + 15} l3 -3 l3 3z" fill="${mau}" stroke-width="1.5"/><ellipse cx="${x - 4}" cy="${y - 5}" rx="2.5" ry="4" fill="#fff" stroke="none" opacity=".6"/>`;
const MAU_BONG = ['#ff6b6b', '#4dabf7', '#ffd43b', '#69db7c', '#da77f2', '#ffa94d'];
/** Bạn gái cầm `a − b` quả bóng bay, `b` quả đã tuột tay bay lên (lúc đầu có `a` quả → a − b). a ≤ 10, a − b ≤ 8, b ≤ 4. */
export function tranhBongBay(a: number, b: number) {
  const con = a - b;
  const tay: [number, number] = [109, 131];
  const cum = xepHang(con, 4, 68, 26, 27, 30);
  const giu = cum.map(([x, y], i) => `<path d="M${x} ${y + 15} L${tay[0]} ${tay[1]}" stroke="#868e96" stroke-width="1.2" fill="none"/>${bong(x, y, MAU_BONG[i % 6])}`).join('');
  const bay = Array.from({ length: b }, (_, i) => {
    const x = 214 + (i % 2) * 44;
    const y = 30 + Math.floor(i / 2) * 50 + (i % 2) * 18;
    return `<path d="M${x} ${y + 15} q-5 8 0 14 q5 6 0 12" stroke="#868e96" stroke-width="1.2" fill="none"/>${bong(x, y, MAU_BONG[(i + 3) % 6])}`;
  }).join('');
  return svg(300, 192, `${dat(300, 182)}${giu}${be(92, 180, '#f783ac', { gai: true, tay: 'len' })}${bay}${muiTen(166, 92, 196, 62)}`);
}

/** Quả chuối nằm ngang, cong lên, có cuống nâu bên phải và núm đen bên trái; dài khoảng 60. */
const chuoi = (x: number, y: number) =>
  `<g transform="translate(${x} ${y}) rotate(-12) scale(.86)" stroke-width="2.3"><path d="M-28 -6 C-18 16 18 16 28 -6 C16 -2 -16 -2 -28 -6z" fill="#ffd43b"/>` +
  `<path d="M-20 0 C-8 8 8 8 20 0" fill="none" stroke="#f0b400" stroke-width="1.5"/><path d="M28 -6 l7 -6" stroke="#8d5a2b" stroke-width="4.5"/><circle cx="-28" cy="-6" r="2.5" fill="#5c3d2e" stroke="none"/></g>`;
/** Vỏ chuối đã ăn: cuống trên, ba múi vỏ rủ xuống (múi giữa lộ mặt trong màu kem). */
const voChuoi = (x: number, y: number) =>
  phong(x, y, 1.2, `<path d="M0 -14 v-9" stroke="#8d5a2b" stroke-width="3.5"/>` +
    `<path d="M-4 -12 C-14 -8 -22 4 -20 15 C-14 11 -8 2 -2 -5z" fill="#ffd43b"/><path d="M4 -12 C14 -8 22 4 20 15 C14 11 8 2 2 -5z" fill="#ffd43b"/>` +
    `<path d="M-4 -10 C-6 2 -4 12 0 17 C4 12 6 2 4 -10z" fill="#fff3bf"/><ellipse cx="0" cy="-12" rx="6" ry="5" fill="#ffd43b"/>` +
    `<circle cx="-20" cy="15" r="1.8" fill="#5c3d2e" stroke="none"/><circle cx="20" cy="15" r="1.8" fill="#5c3d2e" stroke="none"/><circle cx="0" cy="17" r="1.8" fill="#5c3d2e" stroke="none"/>`);
/** Đĩa có `p` quả chuối, bên cạnh `q` vỏ chuối đã ăn (lúc đầu p + q quả, ăn q quả → còn p). p ≤ 8, q ≤ 3. */
export function tranhChuoi(p: number, q: number) {
  const dia = `<ellipse cx="125" cy="120" rx="120" ry="52" fill="#f1f3f5"/><ellipse cx="125" cy="118" rx="98" ry="38" fill="none" stroke="#ced4da"/>`;
  const qua = xepHang(p, 4, 41, 108, 56, 36).map(([x, y]) => chuoi(x, y)).join('');
  const vo = Array.from({ length: q }, (_, i) => voChuoi(282, 42 + i * 58)).join('');
  return svg(316, 192, `${dia}${qua}${vo}`);
}

const gaCon = (x: number, y: number, quay = 1) =>
  `<g transform="translate(${x} ${y}) scale(${quay} 1)"><path d="M-3 10 v6 M4 10 v6" stroke="#f08c00" stroke-width="2.5"/><ellipse cx="0" cy="0" rx="14" ry="12" fill="#ffe066"/><path d="M-8 -1 q6 6 12 0" fill="none" stroke-width="1.5"/>` +
  `<circle cx="10" cy="-13" r="8.5" fill="#ffe066"/><path d="M18 -14 l6 2 l-6 3z" fill="#f08c00" stroke-width="1.5"/><circle cx="12" cy="-15" r="1.5" fill="${NET}" stroke="none"/></g>`;
/** Hai nhóm gà con: bên trái `a` con, bên phải `b` con (gộp → a + b). a, b ≤ 5. */
export function tranhGaCon(a: number, b: number) {
  const trai = xepHang(a, 3, 30, 100, 46, 46).map(([x, y]) => gaCon(x, y, 1)).join('');
  const phai = xepHang(b, 3, 184, 100, 46, 46).map(([x, y]) => gaCon(x, y, -1)).join('');
  return svg(310, 170, `<ellipse cx="76" cy="124" rx="74" ry="44" fill="#fff3bf" stroke="none"/><ellipse cx="230" cy="124" rx="74" ry="44" fill="#fff3bf" stroke="none"/>${trai}${phai}`);
}

const ganVo = (x: number, y: number) =>
  `<g transform="translate(${x} ${y})"><circle cx="0" cy="-12" r="10" fill="#ffe066"/><path d="M8 -13 l6 2 l-6 3z" fill="#f08c00" stroke-width="1.5"/><circle cx="3" cy="-14" r="1.5" fill="${NET}" stroke="none"/>` +
  `<path d="M-13 -3 l4 -6 l4 5 l5 -6 l4 6 l4 -5 l5 6 q0 18 -13 18 q-13 0 -13 -18z" fill="#fff8e7"/></g>`;
/** Ổ có `n` quả trứng, `k` quả đã nở thành gà con (n − k = số trứng chưa nở). n ≤ 7. */
export function tranhTrungNo(n: number, k: number) {
  const D = 38;
  const no = new Set(Array.from({ length: k }, (_, i) => Math.floor(((i + 0.5) * n) / k)));
  const vat = Array.from({ length: n }, (_, i) => {
    const x = 150 - ((n - 1) * D) / 2 + i * D;
    return no.has(i) ? ganVo(x, 112) : trung(x, 108, 1.15);
  }).join('');
  const o = `<ellipse cx="150" cy="128" rx="${Math.max(80, (n * D) / 2 + 26)}" ry="34" fill="#c08a50"/><path d="M60 118 q30 10 60 0 M150 140 q30 10 60 0 M90 146 q20 6 40 0" fill="none" stroke="#8d5a2b"/>`;
  return svg(300, 172, `${o}${vat}`);
}

/* ─── Đường đi nhiều chặng (Câu 8 "đi mấy bước chân") ─── */
export type DichDen = 'carot' | 'xuong' | 'ca';
const veDich = (k: DichDen, x: number, y: number) =>
  k === 'carot'
    ? `<path d="M${x - 9} ${y - 22} L${x + 9} ${y - 22} L${x} ${y + 22}z" fill="#ff922b"/><path d="M${x - 4} ${y - 8} h6 M${x - 2} ${y + 4} h5" fill="none" stroke="#d9480f" stroke-width="1.5"/><path d="M${x} ${y - 22} q-10 -14 -4 -20 q4 8 4 20 q2 -14 10 -18 q0 10 -10 18z" fill="#51cf66"/>`
    : k === 'xuong'
      ? `<g transform="rotate(-25 ${x} ${y})"><rect x="${x - 18}" y="${y - 5}" width="36" height="10" fill="#fff8e7"/><circle cx="${x - 20}" cy="${y - 6}" r="7" fill="#fff8e7"/><circle cx="${x - 20}" cy="${y + 6}" r="7" fill="#fff8e7"/><circle cx="${x + 20}" cy="${y - 6}" r="7" fill="#fff8e7"/><circle cx="${x + 20}" cy="${y + 6}" r="7" fill="#fff8e7"/><rect x="${x - 17}" y="${y - 4}" width="34" height="8" fill="#fff8e7" stroke="none"/></g>`
      : `<path d="M${x - 22} ${y} q14 -16 32 0 q-18 16 -32 0z" fill="#74c0fc"/><path d="M${x + 10} ${y} l12 -10 v20z" fill="#4dabf7"/><circle cx="${x - 13}" cy="${y - 2}" r="2" fill="${NET}" stroke="none"/>`;
/** Con vật (ảnh `img`) ở đầu đường, đi qua các chặng (số bước ghi trong vòng tròn trên mỗi chặng) đến đích. */
export function tranhDuongDi(img: string, dich: DichDen, chang: number[]) {
  const D = 100;
  const x0 = 70;
  const diem = Array.from({ length: chang.length + 1 }, (_, i) => x0 + i * D);
  const W = diem[diem.length - 1] + 50;
  const da = diem.slice(1, -1).map((x) => `<ellipse cx="${x}" cy="122" rx="20" ry="8" fill="#ced4da"/>`).join('');
  const cung = chang
    .map((n, i) => {
      const a = diem[i] + 12;
      const b = diem[i + 1] - 12;
      const g = (a + b) / 2;
      return `<path d="M${a} 114 Q${g} 58 ${b} 114" fill="none" stroke-dasharray="5 4"/><path d="M${b - 9} 106 L${b} 114 L${b - 11} 116" fill="none"/>` +
        `<circle cx="${g}" cy="76" r="14" fill="#fff3bf"/><text x="${g}" y="83" font-size="19" font-weight="bold" text-anchor="middle" stroke="none" fill="${NET}" font-family="serif">${n}</text>`;
    })
    .join('');
  const conVat = `<image href="${img}" x="${x0 - 62}" y="74" width="62" height="62" preserveAspectRatio="xMidYMid meet"/>`;
  return svg(W, 146, `<path d="M4 132 H${W - 4}" stroke="#8ce99a" stroke-width="5"/>${da}${cung}${conVat}${veDich(dich, diem[diem.length - 1] + 14, 106)}`);
}
