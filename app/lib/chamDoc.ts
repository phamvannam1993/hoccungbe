/**
 * Chấm đọc to KHÔNG dùng AI: so chữ trình duyệt nghe được với bài đọc, từng tiếng một.
 * Dùng dãy con chung dài nhất (LCS) để bé đọc sót / đọc thừa một tiếng thì các tiếng sau vẫn khớp.
 */

export type TiengCham = { goc: string; dung: boolean };

const THANH = /[\u0300\u0301\u0303\u0309\u0323]/g; // huyền, sắc, ngã, hỏi, nặng

/**
 * Đưa dấu thanh về một kiểu đặt: "hoạ" (kiểu cũ) và "họa" (kiểu mới) là CÙNG một chữ,
 * nhưng khác nhau về mã → trình duyệt trả "họa" thì bài ghi "hoạ" bị chấm sai oan.
 * Cách làm: tách dấu thanh khỏi tiếng rồi gắn lại vào một nguyên âm cố định (kiểu cũ) — chỉ để so sánh.
 */
function motKieuDau(tieng: string): string {
  const d = tieng.normalize('NFD');
  const thanh = d.match(THANH)?.[0];
  if (!thanh) return tieng.normalize('NFC');
  const goc = d.replace(THANH, '').normalize('NFC');
  // oa, oe, uy (không có phụ âm cuối) → kiểu cũ đặt dấu ở nguyên âm sau: hoà, khoẻ, thuỷ.
  const m = goc.match(/^(.*?)(oa|oe|uy)$/);
  if (m) return (m[1] + m[2][0] + m[2][1] + thanh).normalize('NFC');
  // Còn lại: giữ vị trí như NFD ban đầu (thanh đi sau nguyên âm mang dấu) — gắn lại đúng chỗ cũ.
  return d.normalize('NFC');
}

/** Bỏ hẳn dấu thanh (giữ dấu mũ/móc: â ă ê ô ơ ư đ) — dùng khi chấm dễ cho bé. */
export function boThanh(tieng: string): string {
  return tieng.normalize('NFD').replace(THANH, '').normalize('NFC');
}

/** Bỏ dấu câu, viết thường, chuẩn hoá Unicode (NFC), một kiểu đặt dấu — GIỮ dấu thanh vì đọc sai thanh là sai. */
export function chuanHoa(s: string): string[] {
  return s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[.,!?;:"“”'‘’()…–—-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map(motKieuDau);
}

/* ── Tiếng có vần hiếm ──
 * Máy nhận giọng (Google, Whisper) đoán chữ theo từ hay gặp, nên tiếng có vần hiếm như "choắt", "loắt",
 * "ngoằn", "xoong" gần như không bao giờ được viết ra đúng dù bé đọc chuẩn: máy ra "chuốt", "chuất", "nuốt".
 * Với riêng những tiếng này, nghe ra tiếng CÙNG THANH, CÙNG ÂM CUỐI và âm đầu thuộc nhóm hay lẫn thì tính đúng. */
const VAN_HIEM = /oă|oo|oe[ont]|uy(?:ch|nh|t|p)|uơ|oach/;
const AM_DAU = /^(ngh|ng|nh|ch|tr|gh|gi|kh|ph|qu|th|[bcdđghklmnpqrstvx])?/;
const AM_CUOI = /(ch|nh|ng|[cmnpt])$/;
const NHOM_DAU: Record<string, string> = { tr: 'ch', n: 'l', x: 's', gi: 'd', r: 'd', k: 'c', q: 'c', qu: 'c', gh: 'g', ngh: 'ng' };
const thanhCua = (t: string) => t.normalize('NFD').match(THANH)?.[0] ?? '';

export function laTiengHiem(t: string): boolean {
  return VAN_HIEM.test(boThanh(t).replace(AM_DAU, ''));
}

function ganTiengHiem(goc: string, nghe: string, deThanh: boolean): boolean {
  const a = boThanh(goc), b = boThanh(nghe);
  const dauA = a.match(AM_DAU)?.[0] ?? '', dauB = b.match(AM_DAU)?.[0] ?? '';
  if ((NHOM_DAU[dauA] ?? dauA) !== (NHOM_DAU[dauB] ?? dauB)) return false;
  if ((a.match(AM_CUOI)?.[0] ?? '') !== (b.match(AM_CUOI)?.[0] ?? '')) return false;
  const tb = thanhCua(nghe);
  return tb === thanhCua(goc) || (deThanh && tb === '');
}

/**
 * `deThanh`: chấm dễ — nhận đúng cả khi trình duyệt nghe ra tiếng KHÔNG dấu thanh ("hoa" cho "hoạ").
 * Nhận giọng nói của trình duyệt hay làm rơi dấu với giọng trẻ nhỏ, nên trò chơi cho bé bật cờ này;
 * nghe ra một thanh KHÁC (vd "hóa") thì vẫn là sai.
 * `deTuHiem` (mặc định theo deThanh): tiếng có vần hiếm được nhận cả khi máy viết ra tiếng gần giống (xem trên).
 */
export function chamDoc(
  baiDoc: string,
  nghe: string,
  { deThanh = false, deTuHiem = deThanh }: { deThanh?: boolean; deTuHiem?: boolean } = {},
): { tieng: TiengCham[]; diem: number; tuSai: string[] } {
  const gocTho = baiDoc.split(/\s+/).filter(Boolean);
  const goc = gocTho.map((t) => chuanHoa(t)[0] ?? '');
  const hiem = deTuHiem ? goc.filter((g) => g && laTiengHiem(g)) : [];
  const be = chuanHoa(nghe).map((t) => {
    if (goc.includes(t)) return t;
    // Tiếng nghe được không có thanh: nếu khớp với một tiếng của bài khi bỏ thanh thì coi là tiếng đó.
    if (deThanh && t === boThanh(t)) {
      const trung = goc.find((g) => g && boThanh(g) === t);
      if (trung) return trung;
    }
    return hiem.find((g) => ganTiengHiem(g, t, deThanh)) ?? t;
  });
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
