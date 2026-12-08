/**
 * Gia sư gợi ý từng bước — KHÔNG dùng AI: lời gợi ý được dựng từ thuật toán đặt tính.
 *
 * Ba mức gợi ý, không bao giờ nói đáp án trước khi bé thử:
 *   1. Nhắc cách làm (vd "cộng hàng đơn vị trước").
 *   2. Hỏi từng bước nhỏ theo cột (bé trả lời từng bước, sai thì gợi lại bước đó).
 *   3. Hiện lời giải đầy đủ để bé tự so.
 */

export type PhepTinh = '+' | '-' | '×' | ':';
export type BaiToan = { a: number; b: number; op: PhepTinh; loiVan?: string; donVi?: string };

/** Ô trong bảng đặt tính: chữ số kết quả đã biết theo từng cột (từ phải sang), và số nhớ. */
export type BangCot = { a: number; b: number; op: PhepTinh; ketQua: (number | null)[]; nho: (number | null)[] };

export type BuocNho = {
  hoi: string; // Hổ Con hỏi
  dapAn: number;
  khen: string; // nói khi bé trả lời đúng bước này
  bang?: BangCot; // trạng thái bảng SAU khi trả lời đúng
};

/** Dấu hiển thị (dấu trừ thật, không phải gạch nối). */
export const DAU: Record<PhepTinh, string> = { '+': '+', '-': '−', '×': '×', ':': ':' };

export function ketQua(p: BaiToan): number {
  switch (p.op) {
    case '+':
      return p.a + p.b;
    case '-':
      return p.a - p.b;
    case '×':
      return p.a * p.b;
    case ':':
      return p.a / p.b;
  }
}

const chuSo = (n: number) => String(n).split('').reverse().map(Number);
const TEN_HANG = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn'];

/** Mức 1: nhắc chiến lược, không có con số đáp án. */
export function goiYMot(p: BaiToan): string {
  if (p.op === '+') return p.a >= 10 || p.b >= 10 ? 'Mình đặt tính rồi cộng hàng đơn vị trước nhé, nhớ sang hàng chục nếu tổng từ 10 trở lên.' : `Đếm thêm: bắt đầu từ ${Math.max(p.a, p.b)}, đếm thêm ${Math.min(p.a, p.b)} nữa.`;
  if (p.op === '-') return p.a >= 10 ? 'Đặt tính rồi trừ hàng đơn vị trước. Số trên nhỏ hơn số dưới thì mượn 1 chục.' : `Có ${p.a}, bớt đi ${p.b}. Đếm lùi ${p.b} bước từ ${p.a} xem.`;
  if (p.op === '×') return p.a >= 10 ? `Nhân lần lượt từ hàng đơn vị của ${p.a}, nhớ sang hàng chục.` : `${p.a} × ${p.b} là ${p.b} lần ${p.a} cộng lại. Con nhớ bảng nhân ${p.a} không?`;
  return `${p.a} : ${p.b} — nghĩ xem ${p.b} nhân mấy thì bằng ${p.a}?`;
}

function bangRong(p: BaiToan, cot: number): BangCot {
  return { a: p.a, b: p.b, op: p.op, ketQua: Array(cot).fill(null), nho: Array(cot).fill(null) };
}

/** Mức 2: chuỗi câu hỏi nhỏ theo cột. */
export function cacBuoc(p: BaiToan): BuocNho[] {
  const buoc: BuocNho[] = [];
  if (p.op === '+' || p.op === '-') {
    const A = chuSo(p.a);
    const B = chuSo(p.b);
    const kq = chuSo(ketQua(p));
    const soCot = Math.max(A.length, B.length);
    const bang = bangRong(p, Math.max(soCot, kq.length));
    let nho = 0;
    for (let i = 0; i < soCot; i++) {
      const x = A[i] ?? 0;
      const y = B[i] ?? 0;
      const hang = TEN_HANG[i] ?? `hàng thứ ${i + 1}`;
      if (p.op === '+') {
        const tong = x + y + nho;
        const coNho = nho ? ` + ${nho} (nhớ)` : '';
        buoc.push({
          hoi: `Hàng ${hang}: ${x} + ${y}${coNho} bằng mấy?`,
          dapAn: tong,
          khen: tong >= 10 ? `Đúng! Viết ${tong % 10}, nhớ 1 sang hàng ${TEN_HANG[i + 1] ?? 'tiếp'}.` : `Đúng! Viết ${tong}.`,
        });
        bang.ketQua[i] = tong % 10;
        nho = tong >= 10 ? 1 : 0;
        if (nho) bang.nho[i + 1] = 1;
        if (i === soCot - 1 && nho) bang.ketQua[i + 1] = 1;
      } else {
        const tru = y + nho;
        const muon = x < tru;
        const hieu = (muon ? x + 10 : x) - tru;
        buoc.push({
          hoi: muon
            ? `Hàng ${hang}: ${x} không trừ được ${tru}, mượn 1 chục thành ${x + 10}. ${x + 10} − ${tru} bằng mấy?`
            : `Hàng ${hang}: ${x} − ${y}${nho ? ` − ${nho} (trả mượn)` : ''} bằng mấy?`,
          dapAn: hieu,
          khen: muon ? `Đúng! Viết ${hieu}, nhớ trả 1 ở hàng ${TEN_HANG[i + 1] ?? 'tiếp'}.` : `Đúng! Viết ${hieu}.`,
        });
        bang.ketQua[i] = hieu;
        nho = muon ? 1 : 0;
        if (nho) bang.nho[i + 1] = 1;
      }
      buoc[buoc.length - 1].bang = { ...bang, ketQua: [...bang.ketQua], nho: [...bang.nho] };
    }
    return buoc;
  }
  if (p.op === '×') {
    const A = chuSo(p.a);
    const kq = chuSo(ketQua(p));
    const bang = bangRong(p, kq.length);
    let nho = 0;
    A.forEach((x, i) => {
      const tich = x * p.b + nho;
      const hang = TEN_HANG[i] ?? `hàng thứ ${i + 1}`;
      const cuoi = i === A.length - 1;
      buoc.push({
        hoi: `Hàng ${hang}: ${x} × ${p.b}${nho ? ` + ${nho} (nhớ)` : ''} bằng mấy?`,
        dapAn: tich,
        khen: cuoi ? `Đúng! Viết ${tich}.` : tich >= 10 ? `Đúng! Viết ${tich % 10}, nhớ ${Math.floor(tich / 10)}.` : `Đúng! Viết ${tich}.`,
      });
      if (cuoi) chuSo(tich).forEach((d, j) => (bang.ketQua[i + j] = d));
      else bang.ketQua[i] = tich % 10;
      nho = Math.floor(tich / 10);
      if (nho && !cuoi) bang.nho[i + 1] = nho;
      buoc[buoc.length - 1].bang = { ...bang, ketQua: [...bang.ketQua], nho: [...bang.nho] };
    });
    return buoc;
  }
  // Chia: dựa vào bảng nhân (bài chia hết).
  const q = ketQua(p);
  if (q >= 10) {
    const chuc = Math.floor(p.a / 10);
    const thuong1 = Math.floor(chuc / p.b);
    buoc.push({ hoi: `Lấy ${chuc} chục chia ${p.b}: được mấy (lấy phần nguyên)?`, dapAn: thuong1, khen: `Đúng! ${thuong1} × ${p.b} = ${thuong1 * p.b}, còn dư ${chuc - thuong1 * p.b} chục.` });
    const ha = (chuc - thuong1 * p.b) * 10 + (p.a % 10);
    buoc.push({ hoi: `Hạ ${p.a % 10} xuống được ${ha}. ${ha} : ${p.b} bằng mấy?`, dapAn: ha / p.b, khen: `Đúng! Viết ${ha / p.b} cạnh ${thuong1}.` });
  } else {
    buoc.push({ hoi: `${p.b} × mấy = ${p.a}?`, dapAn: q, khen: `Đúng! Vì ${p.b} × ${q} = ${p.a}.` });
  }
  return buoc;
}

/** Mức 3: lời giải đầy đủ (bé tự so với bài mình). */
export function loiGiai(p: BaiToan): string[] {
  const kq = ketQua(p);
  const dong = cacBuoc(p).map((b) => `${b.hoi.replace(/ bằng mấy\?$| được mấy \(lấy phần nguyên\)\?$/, '')} → ${b.dapAn}`);
  return [...dong, `Vậy ${p.a} ${DAU[p.op]} ${p.b} = ${kq}${p.donVi ? ` ${p.donVi}` : ''}.`];
}

/** Bé trả lời sai kiểu gì → lời nhắc riêng (vẫn không nói đáp án). */
export function nhanXetSai(p: BaiToan, traLoi: number): string {
  const dung = ketQua(p);
  if (p.op === '+' && traLoi === dung - 10) return 'Gần đúng rồi! Hình như con quên nhớ 1 sang hàng chục.';
  if (p.op === '-' && traLoi === dung + 10) return 'Gần đúng rồi! Mượn 1 chục thì hàng chục phải trả lại 1 nhé.';
  if (p.op === '+' && traLoi === p.a - p.b) return 'Ơ, đây là phép cộng — mình gộp lại chứ không bớt đi.';
  if (p.op === '-' && traLoi === p.a + p.b) return 'Ơ, đây là phép trừ — mình bớt đi chứ không gộp lại.';
  if (Math.abs(traLoi - dung) <= 2) return 'Gần lắm rồi! Kiểm tra lại từng hàng nhé.';
  return 'Chưa đúng rồi, Hổ Con gợi ý nhé.';
}

/* ── Sinh bài theo lớp ─────────────────────────────────────────────── */

type Rng = () => number;
const so = (r: Rng, min: number, max: number) => min + Math.floor(r() * (max - min + 1));

const CHUYEN_CONG = [
  (a: number, b: number) => `Lan có ${a} viên bi, Hùng cho Lan thêm ${b} viên. Hỏi Lan có tất cả bao nhiêu viên bi?`,
  (a: number, b: number) => `Lớp 2A trồng được ${a} cây, lớp 2B trồng được ${b} cây. Hỏi cả hai lớp trồng được bao nhiêu cây?`,
  (a: number, b: number) => `Mẹ hái ${a} quả cam, bố hái ${b} quả cam. Hỏi cả nhà hái được bao nhiêu quả?`,
];
const CHUYEN_TRU = [
  (a: number, b: number) => `Cửa hàng có ${a} quyển vở, đã bán ${b} quyển. Hỏi còn lại bao nhiêu quyển vở?`,
  (a: number, b: number) => `Trên cành có ${a} con chim, ${b} con bay đi. Hỏi còn lại mấy con chim?`,
];

/** Sinh một bài theo lớp. `r` cho phép cố định ngẫu nhiên khi kiểm thử. */
export function sinhBai(lop: number, r: Rng = Math.random): BaiToan {
  const kieu = r();
  if (lop <= 1) {
    if (kieu < 0.5) {
      const a = so(r, 2, 9);
      const b = so(r, 10 - a, 9);
      return { a, b, op: '+' };
    }
    const a = so(r, 11, 18);
    return { a, b: so(r, a - 9, 9), op: '-' };
  }
  if (lop === 2) {
    if (kieu < 0.45) {
      // cộng có nhớ trong 100: hàng đơn vị cộng lại ≥ 10, tổng < 100
      const au = so(r, 1, 9);
      const bu = so(r, 10 - au, 9);
      const at = so(r, 1, 7);
      const bt = so(r, 1, 8 - at);
      const p: BaiToan = { a: at * 10 + au, b: bt * 10 + bu, op: '+' };
      if (r() < 0.5) p.loiVan = CHUYEN_CONG[so(r, 0, CHUYEN_CONG.length - 1)](p.a, p.b);
      return p;
    }
    if (kieu < 0.85) {
      // trừ có nhớ: đơn vị số bị trừ nhỏ hơn đơn vị số trừ
      const at = so(r, 3, 9);
      const au = so(r, 0, 8);
      const bu = so(r, au + 1, 9);
      const bt = so(r, 1, at - 1);
      const p: BaiToan = { a: at * 10 + au, b: bt * 10 + bu, op: '-' };
      if (r() < 0.5) p.loiVan = CHUYEN_TRU[so(r, 0, CHUYEN_TRU.length - 1)](p.a, p.b);
      return p;
    }
    return { a: so(r, 2, 5), b: so(r, 2, 9), op: '×' };
  }
  // lớp 3 trở lên
  if (kieu < 0.3) return { a: so(r, 12, 49), b: so(r, 2, 9), op: '×' };
  if (kieu < 0.55) {
    const b = so(r, 2, 9);
    const q = so(r, 11, 30);
    return { a: b * q, b, op: ':' };
  }
  if (kieu < 0.8) return { a: so(r, 150, 699), b: so(r, 120, 299), op: '+' };
  const a = so(r, 400, 999);
  return { a, b: so(r, 105, a - 100), op: '-' };
}
