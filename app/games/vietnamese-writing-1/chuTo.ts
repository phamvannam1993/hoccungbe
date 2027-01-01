// Ghép chữ để tô: một chữ hoa (lấy nguyên từ letter-tracing) hoặc cả một từ ngắn "chữ hoa + chữ thường" (vd "Bà", "Lan"),
// thu nhỏ và xếp cạnh nhau trên cùng khung ô li 600×520; dấu thanh (sắc, huyền, hỏi, ngã, nặng) vẽ thêm thành nét riêng,
// tô sau phần thân chữ như khi viết tay.

import { TRACE_LETTERS, type TraceLetter } from '../letter-tracing/letters';

type Diem = { x: number; y: number };

const THANH: Record<string, string> = { '́': 'sac', '̀': 'huyen', '̉': 'hoi', '̃': 'nga', '̣': 'nang' };

/** Tách một chữ cái có dấu thanh thành chữ gốc (giữ mũ, móc, trăng) + tên dấu thanh. */
function tachThanh(c: string): { goc: string; thanh: string } {
  let thanh = '';
  const goc = [...c.normalize('NFD')]
    .filter((k) => {
      if (THANH[k]) {
        thanh = THANH[k];
        return false;
      }
      return true;
    })
    .join('')
    .normalize('NFC');
  return { goc, thanh };
}

/** Đổi mọi cặp số "x y" trong path (chỉ có M, L, C, Z tuyệt đối). */
function doiPath(d: string, f: (p: Diem) => Diem): string {
  const so = d.match(/-?[\d.]+/g)?.map(Number) ?? [];
  let i = 0;
  return d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, () => {
    const p = f({ x: so[i], y: so[i + 1] });
    i += 2;
    return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  });
}

function khung(paths: string[]) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  paths.forEach((d) => {
    const so = d.match(/-?[\d.]+/g)?.map(Number) ?? [];
    for (let i = 0; i + 1 < so.length; i += 2) {
      x0 = Math.min(x0, so[i]); x1 = Math.max(x1, so[i]);
      y0 = Math.min(y0, so[i + 1]); y1 = Math.max(y1, so[i + 1]);
    }
  });
  return { x0, x1, y0, y1 };
}

/** Nét dấu thanh, đặt theo tâm x và đỉnh (hoặc chân, với dấu nặng) của chữ mang dấu. */
function netThanh(thanh: string, cx: number, tren: number, duoi: number): string {
  const t = tren - 14;
  switch (thanh) {
    case 'sac': return `M${cx - 8} ${t} L${cx + 12} ${t - 26}`; // nét xiên phải, viết từ dưới lên
    case 'huyen': return `M${cx - 12} ${t - 26} L${cx + 8} ${t}`; // nét xiên trái, viết từ trên xuống
    case 'hoi': return `M${cx - 9} ${t - 22} C${cx - 4} ${t - 34} ${cx + 14} ${t - 30} ${cx + 10} ${t - 18} C${cx + 8} ${t - 12} ${cx} ${t - 12} ${cx} ${t - 2}`;
    case 'nga': return `M${cx - 16} ${t - 6} C${cx - 10} ${t - 22} ${cx - 4} ${t - 18} ${cx} ${t - 12} C${cx + 4} ${t - 6} ${cx + 10} ${t - 4} ${cx + 16} ${t - 20}`;
    case 'nang': return `M${cx - 5} ${duoi + 22} C${cx - 5} ${duoi + 14} ${cx + 5} ${duoi + 14} ${cx + 5} ${duoi + 22} C${cx + 5} ${duoi + 30} ${cx - 5} ${duoi + 30} ${cx - 5} ${duoi + 22}`;
    default: return '';
  }
}

const laHoa = (c: string) => c !== c.toLowerCase();

/** Chữ (hoặc từ) để tô trên khung 600×520. */
export function chuTo(chu: string): TraceLetter {
  const chuCai = [...chu];
  if (chuCai.length === 1) return TRACE_LETTERS.find((l) => l.key === chu) ?? TRACE_LETTERS[0];

  const ds = chuCai.map((c) => {
    const { goc, thanh } = tachThanh(c);
    const mau = TRACE_LETTERS.find((l) => l.key === goc) ?? TRACE_LETTERS[0];
    const b = khung(mau.paths);
    // Chân chữ: chữ hoa 420, chữ thường ~405 (chữ g, y có nét dưới dòng).
    // Chữ thường thu nhỏ hơn chữ hoa (chữ hoa cao gấp rưỡi – gấp đôi phần thân chữ thường, như vở ô li).
    return { mau, thanh, b, chan: laHoa(goc) ? 420 : 405, ti: laHoa(goc) ? 1 : 0.74, mu: /[âêô]/.test(goc) };
  });
  const CACH = 56;
  const rongGoc = ds.reduce((s, c) => s + (c.b.x1 - c.b.x0) * c.ti, 0) + CACH * (ds.length - 1);
  const k = Math.min(0.66, 450 / rongGoc);
  let x = 110 + (470 - rongGoc * k) / 2;

  const paths: string[] = [];
  const strokeWidths: number[] = [];
  const numberPositions: Diem[] = [];
  const dau: { d: string; so: Diem }[] = [];
  ds.forEach(({ mau, thanh, b, chan, ti, mu }) => {
    const kk = k * ti;
    const f = (p: Diem): Diem => ({ x: x + (p.x - b.x0) * kk, y: 420 - (chan - p.y) * kk });
    mau.paths.forEach((d, i) => {
      paths.push(doiPath(d, f));
      strokeWidths.push(Math.max(10, (mau.strokeWidths?.[i] ?? 16) * 0.8));
      const so = mau.numberPositions?.[i];
      numberPositions.push(so ? f(so) : f({ x: b.x0, y: b.y0 }));
    });
    if (thanh) {
      // Chữ có mũ (â, ê, ô): dấu sắc/huyền/hỏi/ngã đặt lệch sang phải mũ cho khỏi đè.
      const tam = x + ((b.x1 - b.x0) * kk) / 2 + (mu && thanh !== 'nang' ? 30 : 0);
      const tren = f({ x: 0, y: b.y0 }).y + (mu && thanh !== 'nang' ? 22 : 0);
      const d = netThanh(thanh, Math.round(tam), Math.round(tren), Math.round(f({ x: 0, y: b.y1 }).y));
      const m = d.match(/M(-?[\d.]+) (-?[\d.]+)/)!;
      dau.push({ d, so: { x: Number(m[1]) - 18, y: Number(m[2]) - 14 } });
    }
    x += (b.x1 - b.x0) * kk + CACH * k;
  });
  // Dấu thanh tô sau cùng (viết xong thân chữ mới đánh dấu).
  dau.forEach(({ d, so }) => {
    paths.push(d);
    strokeWidths.push(9);
    numberPositions.push(so);
  });
  return { key: chu, label: chu, speak: chu, paths, strokeWidths, numberPositions };
}
