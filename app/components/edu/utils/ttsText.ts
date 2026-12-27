// Tiền xử lý văn bản trước khi đọc (TTS) — dùng CHUNG cho trang làm bài tập
// (QuizPlayPage) và trò chơi, để giọng đọc & cách đọc hoàn toàn giống nhau:
// đổi số sang chữ Việt, đọc phân số "a phần b", ô trống [bN] → "mấy", ký hiệu
// toán → chữ (cộng/trừ/nhân/chia/bằng/lớn hơn/bé hơn…).

import { chiKhi } from '../../../lib/chiKhi';
import { docDaySo } from '../../../lib/docDaySo';
const VI_NUMBERS: Record<number, string> = {
  0: 'không', 1: 'một', 2: 'hai', 3: 'ba', 4: 'bốn', 5: 'năm',
  6: 'sáu', 7: 'bảy', 8: 'tám', 9: 'chín', 10: 'mười',
  11: 'mười một', 12: 'mười hai', 13: 'mười ba', 14: 'mười bốn', 15: 'mười lăm',
  16: 'mười sáu', 17: 'mười bảy', 18: 'mười tám', 19: 'mười chín', 20: 'hai mươi',
};

export function numToVi(n: number): string {
  if (VI_NUMBERS[n] !== undefined) return VI_NUMBERS[n];
  if (n < 100) {
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const tensWord = ['', '', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'][tens];
    const onesWord = ones === 0 ? '' : ones === 5 ? ' lăm' : ones === 1 ? ' mốt' : ' ' + VI_NUMBERS[ones];
    return `${tensWord} mươi${onesWord}`;
  }
  return String(n);
}

// Tên âm của phụ âm (cách cô đọc ở lớp 1): "ch" → "chờ", "tr" → "trờ". Máy đọc để nguyên thì đánh vần từng chữ cái.
const TEN_AM: Record<string, string> = {
  ngh: 'ngờ kép', ng: 'ngờ', gh: 'gờ kép', ch: 'chờ', tr: 'trờ', nh: 'nhờ', th: 'thờ', kh: 'khờ', ph: 'phờ', gi: 'giờ', qu: 'quờ',
  b: 'bờ', c: 'cờ', d: 'dờ', đ: 'đờ', g: 'gờ', h: 'hờ', k: 'ca', l: 'lờ', m: 'mờ', n: 'nờ', p: 'pờ', r: 'rờ', s: 'sờ', t: 'tờ',
  v: 'vờ', x: 'xờ',
};
const AM_GHEP = 'ngh|ng|gh|ch|tr|nh|th|kh|ph|gi|qu';
const AM_DON = '[bcdđghklmnprstvx]';

/** "Điền ch hoặc tr…", "r, d hoặc gi", ô trống dính vào vần ("[b1]ững chạc", "_í") — đọc như cô giáo, không đánh vần / không "mấyững". */
function docAmVaOTrong(text: string): string {
  const ten = (am: string) => TEN_AM[am.toLowerCase()] ?? am;
  // chỉ chữ thường hoặc hoa chữ đầu ("Ch"): "GH", "TH" viết hoa thường là tên đoạn thẳng / điểm
  const am = `(?:${AM_GHEP}|${AM_DON}|${AM_GHEP.split('|').map((x) => x[0].toUpperCase() + x.slice(1)).join('|')})`;
  return text
    // dãy phụ âm "X, Y hoặc/hay Z" (cả phụ âm đơn — chỉ đổi trong dãy này, chữ cái lẻ khác giữ nguyên)
    .replace(new RegExp(`(?<![\\p{L}'’])${am}(?:\\s*,\\s*${am})*\\s+(?:hoặc|hay)\\s+${am}(?![\\p{L}'’])`, 'gu'),
      (m) => m.replace(new RegExp(`(?<!\\p{L})${am}(?!\\p{L})`, 'gu'), (x) => (x === 'hoặc' || x === 'hay' ? x : ten(x))))
    // phụ âm ghép đứng riêng (không phải một tiếng Việt): "bắt đầu bằng ch" → "bắt đầu bằng chờ"
    .replace(new RegExp(`(?<!\\p{L})(${AM_GHEP}|${AM_GHEP.split('|').map((x) => x[0].toUpperCase() + x.slice(1)).join('|')})(?!\\p{L})`, 'gu'), (_m, a) => ten(a))
    // ô trống dính chữ: ngắt nghỉ thay cho "mấy"
    .replace(/\[b\d+\](?=\p{L})|(?<=\p{L})\[b\d+\]|_+(?=\p{L})|(?<=\p{L})_+/gu, ' , ')
    // "x… - đ… - th…": gạch nối giữa các chỗ trống là ngắt nghỉ, không phải "trừ"
    .replace(/(?<=…)\s*[-−–]\s*|\s+[-−–]\s*(?=…)/g, ', ');
}

/** `amViet=false`: bài tiếng Anh — "th" trong "thirty" không đọc thành "thờ". */
export function preprocessTTS(text: string, amViet = true): string {
  // Dãy số "1 - 2 - ... - 5": dấu gạch là ngắt nghỉ, không phải "trừ" (giống api tts-preprocess)
  return docDaySo(amViet ? docAmVaOTrong(text) : text)
    .replace(/[\u{1F000}-\u{1FFFF}|\u{2600}-\u{27BF}|\u{1F300}-\u{1F9FF}|\u{FE00}-\u{FE0F}|\u{200D}]/gu, '')
    // Gộp số ngăn cách hàng nghìn bằng dấu cách: "1 000" → "1000", "12 500" → "12500"
    // (để TTS đọc trọn số, không tách thành dãy rời rạc).
    .replace(/(\d)[\s ]+(?=\d{3}(?:[^\d]|$))/g, '$1')
    // Số thập phân dấu phẩy (không có dấu cách): "2,5" → "2 phẩy 5".
    .replace(/(\d),(\d)/g, '$1 phẩy $2')
    // Phân số "a/b" → "a phần b" (đặt trước khi số đổi sang chữ và trước xử lý ":").
    .replace(/(\d+)\s*\/\s*(\d+)/g, ' $1 phần $2 ')
    // "Dấu nào đúng? X _ Y" → "X lớn hơn, bé hơn hay bằng Y?"
    .replace(/[Dd]ấu\s+nào\s+đúng\?\s*(\d+)\s*_\s*(\d+)/g, (_m, a, b) =>
      `${numToVi(parseInt(a))} lớn hơn, bé hơn hay bằng ${numToVi(parseInt(b))}?`,
    )
    // fill_blank so sánh: "6 [b1] 4 (điền dấu so sánh)" → "Sáu lớn hơn, bé hơn hay bằng bốn?"
    .replace(/(\d+)\s*\[b\d+\]\s*(\d+)\s*\(điền dấu so sánh\)/gi, (_m, a, b) =>
      `${numToVi(parseInt(a))} lớn hơn, bé hơn hay bằng ${numToVi(parseInt(b))}?`,
    )
    // Dãy số có ô trống [bN]: "5 [b1] 3 [b2] 1" → "năm, mấy, ba, mấy, một".
    .replace(/(?:\d+|\[b\d+\])(?:\s+(?:\d+|\[b\d+\]))+/g, (m) =>
      m.trim().split(/\s+/).map((t) => (/^\[b\d+\]$/.test(t) ? 'mấy' : numToVi(parseInt(t)))).join(', '),
    )
    // Câu kết thúc "?" mà còn [bN] cuối → ô nhập, không đọc.
    .replace(/\?\s*\[b\d+\]\s*[.．]?\s*$/u, '?')
    .replace(/\[b\d+\]/g, 'mấy')
    // "Điền dấu: 2+5 [?] 10-2" → "Điền dấu so sánh thích hợp…: … như thế nào so với …?"
    .replace(/[Dd]iền dấu[^:]*:\s*(.*?)\s*\[\?\]\s*([\w\d\s+\-×÷=<>]+)/g, (_m, left, right) => {
      const mathToVi = (s: string) => s
        .replace(/(\d)[-−–](\d)/g, chiKhi(/\d$/, false, '$1 đến $2'))
        .replace(/[+＋]/g, ' cộng ').replace(/[-−–]/g, ' trừ ')
        .replace(/[×✕*＊·]/g, ' nhân ').replace(/[÷]/g, ' chia ')
        .replace(/\d+/g, (n) => numToVi(parseInt(n))).trim();
      return `Điền dấu so sánh thích hợp vào chỗ trống: ${mathToVi(left)} như thế nào so với ${mathToVi(right)}?`;
    })
    .replace(/\[\?\]/g, 'như thế nào so với')
    .replace(/_{2,}/g, 'mấy')
    .replace(/_/g, 'mấy')
    .replace(/\?/g, '')
    .replace(/(\d)[-−–](\d)/g, chiKhi(/\d$/, false, '$1 đến $2'))
    .replace(/[+＋]/g, ' cộng ')
    /* ĐƠN VỊ ĐO VIẾT TẮT → ĐỌC THÀNH CHỮ. Soát 1.682 câu của khoá IQ (17/10/2026):
     * 110 chỗ "cm", 55 "kg", 20 "dm", cùng km/mm/ml/cm². Để nguyên thì máy đánh vần
     * từng chữ cái. Chỉ đổi khi đứng SAU MỘT CON SỐ — nếu không "m"/"l" nuốt mọi chữ
     * cái lẻ trong câu. */
    .replace(/(cm|dm|mm|km|kg|ml|l|m)(²|2)?(?![\p{L}\d])/gu, chiKhi(/\d\s{0,2}$/, true, (_m, dv, mu) => {
      const ten: Record<string, string> = { cm: 'xăng ti mét', dm: 'đề xi mét', mm: 'mi li mét', km: 'ki lô mét', kg: 'ki lô gam', ml: 'mi li lít', l: 'lít', m: 'mét' };
      return ` ${ten[String(dv).toLowerCase()] ?? dv}${mu ? ' vuông' : ''} `;
    }))
    /* PHÂN SỐ "1/4" → "một phần tư". Trước luật chia, để "/" không thành phép chia. */
    .replace(/(\d{1,2})\s*\/\s*(\d{1,2})(?![\d/])/g, chiKhi(/[\d/]$/, false, (_m, a, b) => {
      const mau: Record<string, string> = { '2': 'hai', '3': 'ba', '4': 'tư', '5': 'năm', '6': 'sáu', '8': 'tám', '10': 'mười' };
      return ` ${numToVi(parseInt(String(a)))} phần ${mau[String(b)] ?? numToVi(parseInt(String(b)))} `;
    }))
    /* GẠCH NỐI GIỮA HAI CHỮ CÁI LÀ TỪ GHÉP, KHÔNG PHẢI PHÉP TRỪ: "xăng-ti-mét" bị
     * đọc thành "xăng trừ ti trừ mét" (thầy nghe 17/10/2026). Phải chạy TRƯỚC luật
     * phép trừ ngay dưới.
     *
     * BẢN NÀY PHẢI GIỐNG HỆT `api-hoccungbe/src/modules/tts/tts-preprocess.ts`:
     * `cacheKey` tính từ kết quả của phép này, lệch một ký tự là tra trượt hết. */
    .replace(/[-−–](?=\p{L})/gu, chiKhi(/\p{L}$/u, true, ' '))
    .replace(/[-−–]/g, ' trừ ')
    .replace(/[×✕*＊·]/g, ' nhân ')
    // Dấu chia toán: "x : 6" / "12 : 3" → "chia" (chỉ khi ":" có space 2 bên, không phải nhãn).
    .replace(/\s+:\s+(?=\w)/g, chiKhi(/\w$/, true, ' chia '))
    .replace(/(\d)\s*:\s*(\d)/g, '$1 chia $2')
    .replace(/[÷]/g, ' chia ')
    .replace(/=/g, ' bằng ')
    .replace(/</g, ' nhỏ hơn ')
    .replace(/>/g, ' lớn hơn ')
    .replace(/≤/g, ' nhỏ hơn hoặc bằng ')
    .replace(/≥/g, ' lớn hơn hoặc bằng ')
    .replace(/≠/g, ' khác ')
    // ── Đơn vị đo → đọc đầy đủ tiếng Việt (đặt TRƯỚC bước đổi số sang chữ) ──
    // Vận tốc (có "/") — xử lý trước đơn vị cơ bản.
    .replace(/km\s*\/\s*(?:giờ|h)(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' ki lô mét trên giờ '))
    .replace(/m\s*\/\s*(?:giây|s)(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' mét trên giây '))
    .replace(/m\s*\/\s*phút(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' mét trên phút '))
    // Diện tích / thể tích (mũ ² ³) — xử lý trước đơn vị dài.
    .replace(/km(?:²|2)(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' ki lô mét vuông '))
    .replace(/dm(?:²|2)(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' đề xi mét vuông '))
    .replace(/cm(?:²|2)(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' xen ti mét vuông '))
    .replace(/mm(?:²|2)(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' mi li mét vuông '))
    .replace(/m(?:²|2)(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' mét vuông '))
    .replace(/dm(?:³|3)(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' đề xi mét khối '))
    .replace(/cm(?:³|3)(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' xen ti mét khối '))
    .replace(/m(?:³|3)(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' mét khối '))
    // Đơn vị cơ bản (nhiều ký tự).
    .replace(/km(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' ki lô mét '))
    .replace(/dm(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' đề xi mét '))
    .replace(/cm(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' xen ti mét '))
    .replace(/mm(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' mi li mét '))
    .replace(/kg(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' ki lô gam '))
    .replace(/mg(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' mi li gam '))
    .replace(/ml(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' mi li lít '))
    .replace(/ha(?!\p{L})/gu, chiKhi(/\p{L}$/u, false, ' héc ta '))
    // Đơn vị 1 ký tự (m, g) chỉ đổi khi đứng ngay sau một chữ số.
    .replace(/(\d)\s*m(?!\p{L})/gu, '$1 mét ')
    .replace(/(\d)\s*g(?!\p{L})/gu, '$1 gam ')
    // Nhiệt độ, phần trăm.
    .replace(/°\s*C(?!\p{L})/gu, ' độ xê ')
    .replace(/°/g, ' độ ')
    .replace(/%/g, ' phần trăm ')
    .replace(/\d+/g, (m) => numToVi(parseInt(m)))
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** Cho phần tiếng Việt trong bài tiếng Anh: giữ nguyên "th", "ch"… (là chữ cái tiếng Anh). */
export const preprocessTTSTiengAnh = (text: string): string => preprocessTTS(text, false);
