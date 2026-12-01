/**
 * Chấm đọc to KHÔNG dùng AI: so chữ trình duyệt nghe được với bài đọc, từng tiếng một.
 * Dùng dãy con chung dài nhất (LCS) để bé đọc sót / đọc thừa một tiếng thì các tiếng sau vẫn khớp.
 */

export type TiengCham = { goc: string; dung: boolean };

/** Bỏ dấu câu, viết thường, chuẩn hoá Unicode (NFC) — GIỮ dấu thanh vì đọc sai thanh là sai. */
export function chuanHoa(s: string): string[] {
  return s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[.,!?;:"“”'‘’()…–—-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export function chamDoc(baiDoc: string, nghe: string): { tieng: TiengCham[]; diem: number; tuSai: string[] } {
  const gocTho = baiDoc.split(/\s+/).filter(Boolean);
  const goc = gocTho.map((t) => chuanHoa(t)[0] ?? '');
  const be = chuanHoa(nghe);
  const n = goc.length;
  const m = be.length;
  const L: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--) L[i][j] = goc[i] && goc[i] === be[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const dung = Array(n).fill(false);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (goc[i] && goc[i] === be[j]) {
      dung[i] = true;
      i++;
      j++;
    } else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else j++;
  }
  const tieng = gocTho.map((g, k) => ({ goc: g, dung: dung[k] || !goc[k] }));
  const coChu = tieng.filter((_, k) => goc[k]);
  const diem = coChu.length ? Math.round((coChu.filter((t) => t.dung).length / coChu.length) * 100) : 0;
  const tuSai = [...new Set(tieng.filter((t, k) => !t.dung && goc[k]).map((t) => chuanHoa(t.goc)[0]))];
  return { tieng, diem, tuSai };
}
