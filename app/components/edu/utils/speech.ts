// utils/speech.ts
// Đọc bằng giọng riêng của app qua /api/tts (natural voice, cached). Không dùng Google TTS.
//
// iOS Safari chặn phát audio ngoài cử chỉ người dùng. Vì vậy ta DÙNG CHUNG một phần tử
// <audio> duy nhất và "mở khóa" nó ngay trong lần chạm đầu tiên (unlockAudio) — sau đó
// mọi lần gọi speakText (kể cả tự động, không do chạm) đều phát được trên iPhone.

import { docDaySo } from '../../../lib/docDaySo';
export type SpeakTextOptions = {
  lang?: string;
  rate?: number;
  pitch?: number;
  volume?: number;
  preferredVoiceNameIncludes?: string[];
};

// WAV im lặng cực ngắn để "bless" phần tử audio trong cử chỉ chạm.
const SILENT_WAV =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';

let _audioEl: HTMLAudioElement | null = null;
let _unlocked = false;
let _gen = 0; // đánh dấu lần phát mới nhất → huỷ chuỗi audio nối tiếp cũ đang chờ

function getEl(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!_audioEl) {
    _audioEl = new Audio();
    _audioEl.preload = 'auto';
  }
  return _audioEl;
}

// Gọi trong một sự kiện chạm/click (vd khi bấm "Bắt đầu đua") để cho phép iOS
// phát audio tự động về sau. An toàn khi gọi nhiều lần.
export function unlockAudio(): void {
  if (typeof window === 'undefined' || _unlocked) return;
  const el = getEl();
  if (!el) return;
  try {
    el.muted = true;
    el.src = SILENT_WAV;
    const p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        el.pause();
        try { el.currentTime = 0; } catch { /* ignore */ }
        el.muted = false;
        _unlocked = true;
      }).catch(() => { el.muted = false; });
    } else {
      el.muted = false;
      _unlocked = true;
    }
  } catch {
    el.muted = false;
  }
}

/**
 * /api/tts chỉ đọc ~200 ký tự / lần (giới hạn của máy đọc), đoạn dài hơn bị cắt cụt giữa chừng.
 * Tách thành các mẩu ≤ max ký tự, ưu tiên ngắt ở cuối câu, rồi dấu phẩy, cuối cùng ở khoảng trắng — để đọc nối tiếp.
 */
export function tachDoanDoc(text: string, max = 180): string[] {
  const t = text.replace(/\s+/g, ' ').trim();
  if (!t) return [];
  if (t.length <= max) return [t];
  const out: string[] = [];
  const them = (manh: string[], noi: string) => {
    let cur = '';
    for (const m of manh) {
      const ghep = cur ? cur + noi + m : m;
      if (ghep.length <= max) { cur = ghep; continue; }
      if (cur) out.push(cur);
      cur = m;
    }
    return cur;
  };
  // 1) theo câu (giữ dấu câu), 2) câu quá dài thì theo dấu phẩy, 3) vẫn dài thì theo từ
  const cau = t.match(/[^.!?…;:]+[.!?…;:]*["”»)]*\s*/g)?.map((x) => x.trim()).filter(Boolean) ?? [t];
  const manh: string[] = [];
  for (const c of cau) {
    if (c.length <= max) { manh.push(c); continue; }
    for (const p of c.split(/(?<=,)\s*/)) {
      if (p.length <= max) { manh.push(p); continue; }
      let cur = '';
      for (const w of p.split(' ')) {
        if (cur && (cur + ' ' + w).length > max) { manh.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
      }
      if (cur) manh.push(cur);
    }
  }
  const cuoi = them(manh, ' ');
  if (cuoi) out.push(cuoi);
  return out;
}

export function speakText(text: string, options: SpeakTextOptions = {}): void {
  if (typeof window === 'undefined' || !text || !text.trim()) return;
  if (text.trim().length > 180) {
    const lang = options.lang && options.lang.toLowerCase().startsWith('en') ? 'en' : 'vi';
    speakSequence(tachDoanDoc(text).map((t) => ({ text: t, lang })));
    return;
  }
  const el = getEl();
  if (!el) return;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  try { el.pause(); } catch { /* ignore */ }
  _gen++; // huỷ mọi chuỗi speakSequence đang chờ
  el.onended = null; // xoá callback nối chuỗi cũ để không "hồi sinh" ở lần phát này
  el.muted = false;
  // Ép ngôn ngữ theo option.lang: 'en-US'/'en' → giọng Anh, còn lại → giọng Việt.
  // (Route /api/tts đọc tham số `tl`.) Không có lang → mặc định tiếng Việt.
  const tl = options.lang && options.lang.toLowerCase().startsWith('en') ? 'en' : 'vi';
  // Tái sử dụng cùng một phần tử (đã được mở khóa) → phát được cả khi tự động.
  el.src = ttsUrl(text, tl);
  el.play().catch(() => { /* chỉ dùng giọng API */ });
}

// URL đọc qua proxy /api/tts: tl='en' → giọng Mỹ, 'vi' → giọng Việt. speed<1 → đọc chậm.
// Dùng MP3 server-side (Google Translate TTS) nên KHÔNG phụ thuộc giọng cài trên máy —
// tiếng Anh luôn ra giọng Anh chuẩn, kể cả khi trình duyệt không có voice tiếng Anh.
//
// `v`: đổi số này là mọi trình duyệt bỏ tệp cũ và hỏi lại từ đầu. Cần vì bản
// trước trả kèm `immutable, max-age=1 tuần` — bé nào đã nghe một từ bằng giọng
// Google thì cả tuần sau vẫn nghe đúng tệp đó, dù kho đã có giọng riêng.
// Tăng số này mỗi khi đổi nguồn giọng.
const PHIEN_BAN_GIONG = 3; // 3: tiếng Anh cố định giọng Mỹ (en-US) — URL mới để trình duyệt / CDN không phát lại bản Anh-Anh đã lưu

/**
 * Đổi ký hiệu toán sang chữ TRƯỚC KHI đọc tiếng Việt.
 *
 * Máy đọc dấu "−" thành "gạch ngang", "×" thành "chữ x" — đã nghe thấy thật ở
 * trang sơ đồ đoạn thẳng. Chỉ đổi khi ký hiệu nằm GIỮA HAI SỐ, để không phá
 * các dấu gạch nối trong chữ ("Bê-la", "ba-lô").
 */
function docKyHieuToan(text: string): string {
  // Dãy số "1 - 2 - ... - 5" đọc ngắt bằng dấu phẩy, không phải "trừ" (app/lib/docDaySo.ts)
  return docDaySo(text)
    // Vế trái nhận cả dấu ")" để câu "(87 − 39) : 2" cũng đọc đúng.
    .replace(/([\d)])\s*[+＋]\s*(\d)/g, '$1 cộng $2')
    .replace(/([\d)])\s*[-−–—]\s*(\d)/g, '$1 trừ $2')
    .replace(/([\d)])\s*[×✕x*]\s*(\d)/g, '$1 nhân $2')
    .replace(/([\d)])\s*[:÷]\s*(\d)/g, '$1 chia $2')
    .replace(/([\d)])\s*=\s*(\d)/g, '$1 bằng $2')
    .replace(/(\d)\s*\/\s*(\d)/g, '$1 phần $2')
    // Bỏ ngoặc: đọc lên thì ngoặc không thành tiếng, để lại máy đọc lắp bắp.
    .replace(/[()]/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

const ttsUrl = (text: string, tl: 'en' | 'vi', speed?: number) =>
  `/api/tts?q=${encodeURIComponent(tl === 'vi' ? docKyHieuToan(text) : text.trim())}&tl=${tl}` +
  `${speed && speed < 1 ? `&speed=${speed}` : ''}&v=${PHIEN_BAN_GIONG}`;

// Phát 1 nguồn audio qua phần tử dùng chung; onEnd (nếu có) chạy khi phát xong.
function playSrc(src: string, onEnd?: () => void): void {
  const el = getEl();
  if (!el) return;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  try { el.pause(); } catch { /* ignore */ }
  el.muted = false;
  el.onended = onEnd
    ? () => { el.onended = null; el.onerror = null; onEnd(); }
    : null;
  // Một mẩu tải lỗi (máy giọng đọc trả 502…) thì bỏ qua, đọc tiếp mẩu sau — không để cả chuỗi im bặt.
  el.onerror = onEnd
    ? () => { el.onended = null; el.onerror = null; onEnd(); }
    : null;
  el.src = src;
  el.play().catch(() => { /* chỉ dùng giọng API */ });
}

// Đọc TIẾNG ANH (giọng Mỹ, proxy).
export function speakEnglish(text: string): void {
  if (typeof window === 'undefined' || !text || !text.trim()) return;
  playSrc(ttsUrl(text, 'en'));
}

// Đọc TIẾNG ANH CHẬM (nút con rùa 🐢) — giúp bé nghe rõ từng âm.
export function speakEnglishSlow(text: string): void {
  if (typeof window === 'undefined' || !text || !text.trim()) return;
  playSrc(ttsUrl(text, 'en', 0.5));
}

// ĐÁNH VẦN: đọc CHẬM rồi đọc THƯỜNG (proxy tl=en). Dùng cho phonics.
export function soundOutWord(word: string): void {
  if (typeof window === 'undefined' || !word || !word.trim()) return;
  const w = word.trim();
  playSrc(ttsUrl(w, 'en', 0.3), () => playSrc(ttsUrl(w, 'en')));
}

// Đọc TIẾNG ANH (giọng Mỹ) rồi TỰ ĐỘNG đọc NGHĨA TIẾNG VIỆT (giọng Việt), nối tiếp.
// _gen (khai báo ở đầu file): lần gọi mới huỷ phần tiếng Việt còn chờ của lần cũ.
export function speakEnThenVi(en: string, vi: string): void {
  if (typeof window === 'undefined') return;
  const myGen = ++_gen;
  const thenVi = () => {
    if (myGen !== _gen) return; // đã bị lần gọi mới thay thế
    if (vi && vi.trim()) playSrc(ttsUrl(vi, 'vi'));
  };
  if (en && en.trim()) playSrc(ttsUrl(en, 'en'), thenVi);
  else thenVi();
}

// Đọc TIẾNG ANH rồi đọc LẦN LƯỢT từng nghĩa tiếng Việt.
//
// Nghĩa nhiều vế ("chú, bác, cậu") phải tách ra đọc rời: đưa cả chuỗi cho máy
// đọc thì nó vấp ở dấu phẩy và phát ra thứ khác hẳn ("2, 3, cầu").
export function speakEnThenViList(en: string, vis: string[]): void {
  if (typeof window === 'undefined') return;
  const items: { text: string; lang: 'en' | 'vi' }[] = [];
  if (en && en.trim()) items.push({ text: en, lang: 'en' });
  for (const v of vis || []) if (v && v.trim()) items.push({ text: v, lang: 'vi' });
  if (!items.length) return;
  speakSequence(items);
}

// Đọc lần lượt các nghĩa tiếng Việt (nút loa 🔊 chỉ đọc nghĩa).
export function speakViList(vis: string[]): void {
  if (typeof window === 'undefined') return;
  const items = (vis || []).filter((v) => v && v.trim()).map((v) => ({ text: v, lang: 'vi' as const }));
  if (items.length) speakSequence(items);
}

// Phát NỐI TIẾP nhiều mẩu (hội thoại, bài hát). Mỗi mẩu {text, lang}.
// Dùng chung _gen nên gọi mới (hoặc stopSpeaking) sẽ dừng chuỗi đang phát.
export function speakSequence(
  items: { text: string; lang: 'en' | 'vi'; speed?: number }[],
  onIndex?: (i: number) => void,
  onDone?: () => void,
): void {
  if (typeof window === 'undefined' || !items || !items.length) return;
  const myGen = ++_gen;
  // Mẩu dài quá giới hạn /api/tts (~200 ký tự) thì tách nhỏ, đọc nối tiếp — không bị cắt cụt.
  // `goc` giữ chỉ số mẩu GỐC để onIndex (tô sáng câu đang đọc) không lệch.
  const ds = items.flatMap((it, goc) =>
    it && it.text && it.text.trim().length > 180
      ? tachDoanDoc(it.text).map((t) => ({ it: { ...it, text: t }, goc }))
      : [{ it, goc }],
  );
  let i = 0;
  let truoc = -1;
  const step = () => {
    if (myGen !== _gen) return; // đã dừng / chuyển nội dung khác
    if (i >= ds.length) { onDone?.(); return; }
    const { it, goc } = ds[i++];
    if (!it || !it.text || !it.text.trim()) { step(); return; }
    if (goc !== truoc) { truoc = goc; onIndex?.(goc); }
    playSrc(ttsUrl(it.text, it.lang, it.speed), step); // speed<1 → mẩu này đọc chậm
  };
  step();
}

export function stopSpeaking(): void {
  _gen++; // vô hiệu hoá chuỗi speakSequence đang chờ
  if (_audioEl) {
    _audioEl.onended = null; // xoá callback nối chuỗi để không phát tiếp
    _audioEl.onerror = null;
    try { _audioEl.pause(); } catch { /* ignore */ }
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function pauseSpeaking(): void {
  if (_audioEl) {
    try { _audioEl.pause(); } catch { /* ignore */ }
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.pause();
  }
}

export function resumeSpeaking(): void {
  if (_audioEl) _audioEl.play().catch(() => {});
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.resume();
  }
}
