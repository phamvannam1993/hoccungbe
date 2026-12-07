/**
 * Dãy số viết bằng dấu gạch ("1 - 2 - ... - 5", "2 – 4 – 6 – ?") KHÔNG phải phép trừ.
 *
 * Mọi bộ đổi ký hiệu toán sang lời đọc (speech.ts, ttsText.ts, ExamPage, skillSpeech, khoá IQ, tính nhẩm)
 * đều đổi dấu gạch giữa hai số thành "trừ" → máy đọc "một trừ hai trừ ba". Hàm này chạy TRƯỚC các luật đó:
 * nhận ra dãy và đổi dấu gạch thành dấu phẩy (ngắt nghỉ), chỗ trống trong dãy đọc là "mấy".
 *
 * Là dãy khi: ≥ 3 phần tử nối bằng gạch, KHÔNG có "=", "<", ">" ngay sau (hay ngay trước) — có thì là phép tính
 * ("9 − 3 − 2 = 4") — VÀ hoặc có chỗ trống trong chuỗi, hoặc câu nói rõ là dãy ("dãy" — trừ "dãy tính" —, "tiếp theo",
 * "quy luật", "còn thiếu"). Phép tính ba số không chỗ trống, không chữ "dãy" ("Kết quả của 8 − 4 − 1 là") giữ nguyên.
 *
 * BẢN NÀY PHẢI GIỐNG HỆT `api-hoccungbe/src/modules/tts/doc-day-so.ts` (bộ tạo sẵn âm thanh dùng cùng luật).
 */

const PH = String.raw`(?:\?|…|\.{2,}|_+|□|☐|\[b\d+\])`;
const ITEM = String.raw`(?:${PH}\s*)?(?:\d+|${PH})(?:\s*${PH}(?:\s*\d+)?)?`;
const SEP = String.raw`\s*[-–−]\s*`;
const CHUOI = new RegExp(`${ITEM}(?:${SEP}${ITEM}){2,}`, 'g');
const CO_PH = new RegExp(PH);
const PH_G = new RegExp(PH, 'g');
/** Câu nói rõ là dãy / thứ tự ("dãy tính" là chuỗi phép tính, không tính). Rà 122 câu có chuỗi số nối gạch trong DB 07/12/2026:
 *  "Xếp từ lớn đến bé: 5 - 3 - 4 - 2 - 1 - 0" bị đọc "năm trừ ba trừ bốn…". */
const TU_KHOA = /dãy(?!\s+tính)|tiếp theo|quy luật|còn thiếu|xếp|thứ tự|lớn đến (bé|nhỏ)|(bé|nhỏ) đến lớn|tăng dần|giảm dần|đổi chỗ|đếm|giữa|vị trí|đoàn tàu/i;
/** …nhưng câu nói về phép tính thì chuỗi là phép trừ thật ("Sắp xếp kết quả: 9 - 3 - 2, …", "Kết quả của phép tính 8 − 4 − 1"). */
const PHEP_TINH = /phép tính|phép trừ|kết quả|tính:|\btính\b|mượn/i;

export function docDaySo(text: string): string {
  if (!/[-–−]/.test(text)) return text;
  const noiRoLaDay = TU_KHOA.test(text) && !PHEP_TINH.test(text);
  return text.replace(CHUOI, (m: string, off: number, all: string) => {
    if (/^\s*[=<>≤≥]/.test(all.slice(off + m.length)) || /[=<>≤≥]\s*$/.test(all.slice(0, off))) return m;
    if (!CO_PH.test(m) && !noiRoLaDay) return m;
    return m
      .split(/\s*[-–−]\s*/)
      .map((x) => x.replace(PH_G, ' mấy ').trim().replace(/\s+/g, ', '))
      .join(', ');
  });
}
