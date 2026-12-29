/* Bộ vẽ hình cho câu hỏi Toán 1 HK2. Mọi hàm trả về chuỗi SVG (vẽ trên khung 320 × 160 trừ khi đổi).
 * Con vật / đồ vật lấy từ kho ảnh của web (vocab_images): anh('apple', x, y, w) → <image href="kho:apple">,
 * tao.ts thay "kho:<tên>" bằng URL thật. Que tính, khung mười, bảng số, đồng hồ, thước, lịch là đồ dùng học toán → vẽ.
 */

/** Tên ngắn → khoá trong kho vocab_images (GET /api/vocab-images). */
export const KHO: Record<string, string> = {
  apple: 'trai-cay:apple',
  chick: 'dong-vat:chick',
  cat: 'dong-vat:cat',
  fish: 'dong-vat:goldfish',
  carrot: 'rau-cu:carrot',
  egg: 'do-an:egg',
  train: 'phuong-tien:train',
  rabbit: 'dong-vat:rabbit',
  balloon: 'do-choi:balloon',
  basket: 'do-trong-nha:basket',
  candy: 'do-an:candy',
  cake: 'do-an:cake',
  cookie: 'do-an:cookie',
  ball: 'do-choi:ball',
  kite: 'do-choi:kite',
  marble: 'do-choi:marble',
  doll: 'do-choi:doll',
  teddy: 'do-choi:teddy bear',
  robot: 'do-choi:robot',
  pencil: 'do-dung-hoc-tap:pencil',
  crayon: 'do-dung-hoc-tap:crayon',
  eraser: 'do-dung-hoc-tap:eraser',
  ruler: 'do-dung-hoc-tap:ruler',
  book: 'do-dung-hoc-tap:book',
  notebook: 'do-dung-hoc-tap:notebook',
  bag: 'do-dung-hoc-tap:bag',
  pen: 'do-dung-hoc-tap:pen',
  duck: 'dong-vat:duck',
  duckling: 'dong-vat:duckling',
  hen: 'dong-vat:hen',
  dog: 'dong-vat:dog',
  puppy: 'dong-vat:puppy',
  pig: 'dong-vat:pig',
  cow: 'dong-vat:cow',
  bee: 'dong-vat:bee',
  butterfly: 'dong-vat:butterfly',
  bird: 'dong-vat:bird',
  monkey: 'dong-vat:monkey',
  snake: 'dong-vat:snake',
  frog: 'dong-vat:frog',
  turtle: 'dong-vat:turtle',
  tortoise: 'dong-vat:tortoise',
  bear: 'dong-vat:bear',
  panda: 'dong-vat:panda',
  horse: 'dong-vat:horse',
  mouse: 'dong-vat:mouse',
  starfish: 'dong-vat-bien:starfish',
  car: 'phuong-tien:car',
  bus: 'phuong-tien:bus',
  bike: 'phuong-tien:bike',
  boat: 'phuong-tien:boat',
  plane: 'phuong-tien:plane',
  truck: 'phuong-tien:truck',
  flower: 'thien-nhien:flower',
  leaf: 'thien-nhien:leaf',
  tree: 'am-van:cây',
  orange: 'am-van:cam',
  banana: 'am-van:chuối',
  lemon: 'trai-cay:lemon',
  pumpkin: 'rau-cu:pumpkin',
  mushroom: 'rau-cu:mushroom',
  clock: 'do-trong-nha:clock',
  cup: 'do-trong-nha:cup',
  bowl: 'do-trong-nha:bowl',
  plate: 'do-trong-nha:plate',
  chair: 'do-trong-nha:chair',
  table: 'do-trong-nha:table',
  door: 'do-trong-nha:door',
  bed: 'do-trong-nha:bed',
  boy: 'icon:08_anh_dai_dien_be_trai',
  star: 'icon:12_ngoi_sao_nho',
  cave: 'thien-nhien:cave',
};

export const C = { ink: '#1d2433', mute: '#5b6477', blue: '#2b7de9', red: '#e8432f', green: '#2f9e44', sun: '#ffd43b', sky: '#8fd3ff', peach: '#ffb38a', paper: '#fffdf3', line: '#c9d3e3' };
const F = "'Baloo 2', Arial, sans-serif";

type TO = { s?: number; w?: number; c?: string; a?: 'start' | 'middle' | 'end' };
export const chu = (x: number, y: number, s: string | number, o: TO = {}) =>
  `<text x="${x}" y="${y}" font-family="${F}" font-size="${o.s ?? 16}" font-weight="${o.w ?? 700}" fill="${o.c ?? C.ink}" text-anchor="${o.a ?? 'start'}">${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;

/** Ảnh kho, co vừa khung w×h giữ tỉ lệ. */
export const anh = (ten: string, x: number, y: number, w: number, h = w, mo?: number) => {
  if (!KHO[ten]) throw new Error(`Chưa khai báo ảnh kho: ${ten}`);
  return `<image href="kho:${ten}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"${mo != null ? ` opacity="${mo}"` : ''}/>`;
};

/** n ảnh xếp hàng, `cot` ảnh mỗi hàng, bắt đầu từ góc trái trên (x, y). */
export const hangAnh = (ten: string, n: number, cot: number, x: number, y: number, co = 26, cach = 4) =>
  Array.from({ length: n }, (_, i) => anh(ten, x + (i % cot) * (co + cach), y + Math.floor(i / cot) * (co + cach), co)).join('');

/** Nhãn số tròn trắng (gắn lên ảnh). */
export const nhan = (x: number, y: number, t: string | number, r = 11) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/>` + chu(x, y + r * 0.4, t, { s: r * 1.15, w: 800, a: 'middle' });

/** Ô vuông có chữ (thẻ số, ô đánh dấu A/B…). kieu: 'the' vàng | 'trong' nét đứt | 'trang' viền đen. */
export const o = (x: number, y: number, w: number, h: number, t: string | number = '', kieu: 'the' | 'trong' | 'trang' | 'xanh' = 'trang', s?: number) => {
  const nen = { the: C.sun, trong: '#fff', trang: '#fff', xanh: C.sky }[kieu];
  const vien = kieu === 'trong' ? C.blue : C.ink;
  const fs = s ?? Math.min(24, h * 0.52);
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${nen}" stroke="${vien}" stroke-width="2.2"${kieu === 'trong' ? ' stroke-dasharray="5 4"' : ''}/>` + (t !== '' ? chu(x + w / 2, y + h / 2 + fs * 0.36, t, { s: fs, w: 800, a: 'middle', c: kieu === 'trong' ? C.blue : C.ink }) : '');
};

export const muiTen = (x1: number, y1: number, x2: number, y2: number, mau = C.blue) => {
  const g = Math.atan2(y2 - y1, x2 - x1);
  const a = (d: number) => `${(x2 - 9 * Math.cos(g + d)).toFixed(1)},${(y2 - 9 * Math.sin(g + d)).toFixed(1)}`;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${mau}" stroke-width="2.5" stroke-linecap="round"/><polygon points="${x2},${y2} ${a(0.45)} ${a(-0.45)}" fill="${mau}"/>`;
};

/* ── Que tính ── */
export const que = (x: number, y: number, h = 70) => `<rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${C.sun}" stroke="#c99a00" stroke-width="1.2"/>`;
export const bo = (x: number, y: number, h = 70, rong = 33) => {
  const b = (rong - 4) / 9;
  // Dây buộc ghi "10": bé đếm theo bó (mỗi bó 1 chục), không phải đếm từng que.
  return `<g transform="translate(${x} ${y})">${Array.from({ length: 10 }, (_, i) => `<rect x="${(i * b).toFixed(1)}" y="0" width="4" height="${h}" rx="1.6" fill="${C.sun}" stroke="#c99a00" stroke-width="0.8"/>`).join('')}` +
    `<rect x="-3" y="${h / 2 - 8}" width="${rong + 6}" height="16" rx="5" fill="${C.red}"/>` +
    `<text x="${rong / 2}" y="${h / 2 + 4.5}" font-family="${F}" font-size="${rong >= 26 ? 13 : 11}" font-weight="800" fill="#fff" text-anchor="middle">10</text></g>`;
};
/** `chuc` bó và `dv` que lẻ, căn giữa trong bề rộng w (mặc định 320). */
export const queTinh = (chuc: number, dv: number, y = 20, h = 80, w = 320) => {
  const le = dv ? 16 + dv * 11 : 0;
  const buoc = Math.min(50, chuc ? (w - 16 - le) / chuc : 50);
  const rong = chuc * buoc + le;
  let x = (w - rong) / 2 + 4;
  let s = '';
  for (let i = 0; i < chuc; i++, x += buoc) s += bo(x, y, h, Math.min(42, buoc - 9));
  x += 16;
  for (let i = 0; i < dv; i++, x += 11) s += que(x, y, h);
  return s;
};

/* ── Khung mười ── */
export const khung10 = (x: number, y: number, n: number, c = 24, mau = C.blue) => {
  let s = '';
  for (let i = 0; i < 10; i++) {
    const cx = x + (i % 5) * c;
    const cy = y + Math.floor(i / 5) * c;
    s += `<rect x="${cx}" y="${cy}" width="${c}" height="${c}" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/>`;
    if (i < n) s += `<circle cx="${cx + c / 2}" cy="${cy + c / 2}" r="${c * 0.32}" fill="${mau}"/>`;
  }
  return s;
};

/* ── Bảng số: ô `null` để trống (có thể gắn chữ cái), ô {t,to} tô vàng ── */
export type OBang = string | number | null | { t: string | number; to?: boolean; chu?: string };
export const bangSo = (x: number, y: number, cot: number, cw: number, ch: number, o2: OBang[]) =>
  o2
    .map((c, i) => {
      const cx = x + (i % cot) * cw;
      const cy = y + Math.floor(i / cot) * ch;
      if (c === null) return `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="#fff" stroke="${C.line}"/><rect x="${cx + 3}" y="${cy + 3}" width="${cw - 6}" height="${ch - 6}" rx="4" fill="#eef5ff" stroke="${C.blue}" stroke-dasharray="4 3"/>`;
      const v = typeof c === 'object' ? c : { t: c };
      const nen = v.to ? C.sun : '#fff';
      return `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${nen}" stroke="${C.line}"/>` + chu(cx + cw / 2, cy + ch / 2 + 5, v.chu ?? v.t, { s: Math.min(15, ch * 0.5), w: v.chu ? 800 : 600, a: 'middle', c: v.chu ? C.blue : C.ink });
    })
    .join('');

/* ── Tia số vẽ (có ô trống chữ cái) ── */
export const tiaVe = (x0: number, x1: number, y: number, tu: number, den: number, buoc: number, trong: Record<number, string> = {}, hien?: number[]) => {
  const n = Math.round((den - tu) / buoc);
  const dx = (x1 - x0 - 16) / n;
  let s = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${C.ink}" stroke-width="2.5"/><polygon points="${x1 + 8},${y} ${x1},${y - 5} ${x1},${y + 5}" fill="${C.ink}"/>`;
  for (let i = 0; i <= n; i++) {
    const v = tu + i * buoc;
    const x = x0 + 8 + i * dx;
    s += `<line x1="${x}" y1="${y - 7}" x2="${x}" y2="${y + 7}" stroke="${C.ink}" stroke-width="2"/>`;
    if (trong[v] !== undefined) s += o(x - 13, y + 12, 26, 24, trong[v], 'trong', 13);
    else if (!hien || hien.includes(v)) s += chu(x, y + 28, v, { s: 14, a: 'middle', w: 600 });
  }
  return s;
};

/* ── Đồng hồ kim (giờ đúng) ── */
export const dongHo = (cx: number, cy: number, r: number, gio: number, phut = 0) => {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${C.ink}" stroke-width="${r * 0.07}"/>`;
  for (let i = 1; i <= 12; i++) {
    const g = (i * Math.PI) / 6;
    s += chu(cx + Math.sin(g) * r * 0.74, cy - Math.cos(g) * r * 0.74 + r * 0.1, i, { s: r * 0.24, w: 800, a: 'middle' });
  }
  const gp = (phut / 60) * 2 * Math.PI;
  const gg = (((gio % 12) + phut / 60) / 12) * 2 * Math.PI;
  s += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.sin(gp) * r * 0.78).toFixed(1)}" y2="${(cy - Math.cos(gp) * r * 0.78).toFixed(1)}" stroke="${C.blue}" stroke-width="${r * 0.06}" stroke-linecap="round"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.sin(gg) * r * 0.5).toFixed(1)}" y2="${(cy - Math.cos(gg) * r * 0.5).toFixed(1)}" stroke="${C.red}" stroke-width="${r * 0.1}" stroke-linecap="round"/>`;
  return s + `<circle cx="${cx}" cy="${cy}" r="${r * 0.07}" fill="${C.ink}"/>`;
};

/* ── Thước kẻ cm: vạch 0 ở x0, mỗi cm `cm` px ── */
export const thuoc = (x0: number, y: number, soCm: number, cm = 24) => {
  let s = `<rect x="${x0 - 10}" y="${y}" width="${soCm * cm + 20}" height="40" rx="5" fill="#fff3bf" stroke="#c99a00" stroke-width="1.5"/>`;
  for (let i = 0; i <= soCm; i++) {
    s += `<line x1="${x0 + i * cm}" y1="${y}" x2="${x0 + i * cm}" y2="${y + 13}" stroke="${C.ink}" stroke-width="1.6"/>`;
    s += chu(x0 + i * cm, y + 31, i, { s: 12, a: 'middle', w: 700 });
    if (i < soCm) s += `<line x1="${x0 + i * cm + cm / 2}" y1="${y}" x2="${x0 + i * cm + cm / 2}" y2="${y + 7}" stroke="${C.ink}" stroke-width="1"/>`;
  }
  return s;
};

/** Thanh màu nằm ngang (băng giấy, đoạn dây…) dài `dai` px. */
export const bang = (x: number, y: number, dai: number, mau = C.red, cao = 14) => `<rect x="${x}" y="${y}" width="${dai}" height="${cao}" rx="${cao / 2}" fill="${mau}" stroke="${C.ink}" stroke-width="1.2"/>`;

/** Bút chì vẽ, dài `dai` px (đồ vật dùng để so sánh độ dài nên cần co giãn được). */
export const butChi = (x: number, y: number, dai: number, mau = C.sun) =>
  `<rect x="${x}" y="${y}" width="${dai - 18}" height="14" fill="${mau}" stroke="${C.ink}" stroke-width="1.3"/><rect x="${x}" y="${y}" width="8" height="14" fill="#f7a8b8" stroke="${C.ink}" stroke-width="1.3"/><polygon points="${x + dai - 18},${y} ${x + dai},${y + 7} ${x + dai - 18},${y + 14}" fill="#f3d9b1" stroke="${C.ink}" stroke-width="1.3"/><polygon points="${x + dai - 6},${y + 4.3} ${x + dai},${y + 7} ${x + dai - 6},${y + 9.7}" fill="${C.ink}"/>`;

/** Đoạn thẳng có hai đầu mút và tên. */
export const doan = (x1: number, y1: number, x2: number, y2: number, t1 = '', t2 = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.ink}" stroke-width="3"/><circle cx="${x1}" cy="${y1}" r="4" fill="${C.ink}"/><circle cx="${x2}" cy="${y2}" r="4" fill="${C.ink}"/>` +
  (t1 ? chu(x1, y1 - 10, t1, { s: 15, a: 'middle' }) : '') + (t2 ? chu(x2, y2 - 10, t2, { s: 15, a: 'middle' }) : '');

/* ── Tờ lịch ngày ── */
export const toLich = (x: number, y: number, w: number, thu: string, ngay: number | string, thang?: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${w * 1.15}" rx="8" fill="#fff" stroke="${C.ink}" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="${w * 0.3}" rx="8" fill="${C.red}"/><rect x="${x}" y="${y + w * 0.2}" width="${w}" height="${w * 0.1}" fill="${C.red}"/>` +
  chu(x + w / 2, y + w * 0.22, thang ?? '', { s: w * 0.15, a: 'middle', c: '#fff' }) +
  chu(x + w / 2, y + w * 0.78, ngay, { s: w * 0.42, w: 800, a: 'middle' }) +
  chu(x + w / 2, y + w * 1.02, thu, { s: w * 0.15, a: 'middle', c: C.mute });

/** Lịch tháng dạng lưới 7 cột: `batDau` = thứ của ngày 1 (0 = Thứ Hai … 6 = Chủ nhật). */
export const lichThang = (x: number, y: number, cw: number, ch: number, batDau: number, soNgay: number, to: Record<number, string> = {}, an: number[] = []) => {
  const thu = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  let s = thu.map((t, i) => chu(x + i * cw + cw / 2, y + 14, t, { s: 12, a: 'middle', c: i === 6 ? C.red : C.mute })).join('');
  for (let d = 1; d <= soNgay; d++) {
    const k = batDau + d - 1;
    const cx = x + (k % 7) * cw;
    const cy = y + 20 + Math.floor(k / 7) * ch;
    s += `<rect x="${cx + 1}" y="${cy + 1}" width="${cw - 2}" height="${ch - 2}" rx="4" fill="${to[d] ?? '#fff'}" stroke="${C.line}"/>`;
    if (!an.includes(d)) s += chu(cx + cw / 2, cy + ch / 2 + 5, d, { s: Math.min(14, ch * 0.5), a: 'middle', w: 700, c: k % 7 === 6 ? C.red : C.ink });
  }
  return s;
};

/** Sơ đồ tách số (số lớn ở trên, hai phần ở dưới; '?' là phần cần tìm). */
export const tachSo = (cx: number, y: number, tong: string | number, a: string | number, b: string | number) =>
  `<path d="M${cx} ${y + 22} L${cx - 60} ${y + 82} M${cx} ${y + 22} L${cx + 60} ${y + 82}" stroke="${C.ink}" stroke-width="2.5"/>` +
  `<circle cx="${cx}" cy="${y + 22}" r="24" fill="${C.sun}" stroke="${C.ink}" stroke-width="2"/>${chu(cx, y + 30, tong, { s: 22, w: 800, a: 'middle' })}` +
  [[-60, a], [60, b]].map(([d, v]) => `<circle cx="${cx + (d as number)}" cy="${y + 100}" r="22" fill="${v === '?' ? '#fff' : C.sky}" stroke="${v === '?' ? C.blue : C.ink}" stroke-width="2"${v === '?' ? ' stroke-dasharray="5 4"' : ''}/>` + chu(cx + (d as number), y + 108, v, { s: 20, w: 800, a: 'middle', c: v === '?' ? C.red : C.ink })).join('');

/** Phép tính đặt cột (a op b), ô kết quả trống. */
export const datCot = (x: number, y: number, a: number, op: '+' | '-', b: number, kq?: string) => {
  const so = (n: number) => String(n).padStart(2, ' ').split('');
  const cot = (s: string[], yy: number) => s.map((d, i) => (d.trim() ? chu(x + 30 + i * 26, yy, d, { s: 28, w: 800, a: 'middle' }) : '')).join('');
  return cot(so(a), y + 28) + chu(x, y + 46, op === '-' ? '−' : '+', { s: 26, w: 800 }) + cot(so(b), y + 62) +
    `<line x1="${x + 12}" y1="${y + 72}" x2="${x + 70}" y2="${y + 72}" stroke="${C.ink}" stroke-width="2.5"/>` +
    (kq ? cot(kq.padStart(2, ' ').split(''), y + 102) : o(x + 16, y + 78, 24, 30, '', 'trong') + o(x + 43, y + 78, 24, 30, '', 'trong'));
};
