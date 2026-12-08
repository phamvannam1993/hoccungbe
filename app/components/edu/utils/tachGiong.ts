/* Tách câu hỏi của khoá TIẾNG ANH thành các đoạn đọc giọng Anh / giọng Việt.
 *
 * Câu hỏi viết tiếng Việt, phần tiếng Anh thường để trong nháy đơn: "'Hello' nghĩa là gì?", "Đọc: 'Hi, I'm Linh. I like cake.' — …",
 * lựa chọn thì có cái thuần Anh ("Fine, thank you."), có cái thuần Việt ("Xin chào"). Đọc cả câu bằng giọng Việt thì bé nghe "hê-lô"
 * thay vì "hello" — sai đúng thứ cần học.
 *
 * Cách nhận:
 *  1. Cả đoạn không có chữ có dấu tiếng Việt (thường là lựa chọn) → giọng Anh, trừ khi toàn từ tiếng Việt hay viết không dấu
 *     ("con chim", "Anh trai", tên "Lan").
 *  2. Phần trong nháy ('…', "…", “…”) không có dấu tiếng Việt → giọng Anh. Nháy đơn giữa hai chữ cái (I'm, Mai's) là dấu
 *     nháy của từ, không phải dấu mở/đóng.
 *  3. Phần còn lại xét từng CỤM chữ không dấu liền nhau: có ít nhất một từ KHÔNG THỂ là âm tiết tiếng Việt (hello, school, she…)
 *     → cả cụm giọng Anh; toàn từ có thể là tiếng Việt không dấu (an, con, to, Nam, Mai…) → giọng Việt. Nhờ vậy "an toàn",
 *     "tan học", "tên là Nam" vẫn đọc giọng Việt.
 */

export type DoanDoc = { text: string; lang: 'en' | 'vi' };

const CO_DAU = /[àáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i;
const CHU = /[A-Za-zÀ-ỹ]/;

// Âm tiết tiếng Việt viết không dấu: phụ âm đầu? + vần + phụ âm cuối?
const VAN = 'a|e|i|o|u|y|ai|ao|au|ay|eo|eu|ia|iu|oa|oe|oi|oo|ua|ue|ui|uo|uu|uy|ya|ye|ieu|yeu|oai|oay|oeo|uoi|uou|uya|uye|uyu|uay';
const AM_TIET_VIET = new RegExp(`^(ngh|ng|nh|ch|gh|gi|kh|ph|qu|th|tr|[bcdghklmnprstvx])?(${VAN})(ch|ng|nh|[cmnpt])?$`);

/** Từ (không dấu) chắc chắn KHÔNG phải tiếng Việt. */
function laTuAnh(w: string): boolean {
  const t = w.toLowerCase().replace(/['’]/g, '');
  if (!/^[a-z]+$/.test(t)) return false;
  return !AM_TIET_VIET.test(t);
}

// Từ tiếng Anh hay gặp mà viết giống âm tiết tiếng Việt không dấu (lựa chọn "in / on / at", "an", "Hi, Ben.").
const ANH_NGAN = new Set(
  ('i a an am at in on it he me my no so do go oh hi the then them than can ten cat hat pen top hot not cut put got map cap ' +
    'tap net pet set sit pin bin tin hen man men mum mom tea tie pie toe up us ok yes').split(' '),
);
// Từ / tên tiếng Việt hay viết không dấu: một mình chúng thì đọc giọng Việt ("con chim", "Anh trai", lựa chọn "Lan").
const VIET_KHONG_DAU = new Set(
  ('con chim anh em trai hoa ca xanh trong cho hay sai ai bao sao nhau xem sinh tranh mua cao xa tay qua vui nhanh chanh ' +
    'nam mai lan minh linh phong khoa vy trung hai ba').split(' '),
);

/** Cụm chữ không dấu: đọc giọng Anh? `motMinh` = cụm là cả đoạn (lựa chọn), không có tiếng Việt có dấu đứng cạnh. */
function cumLaAnh(tu: string[], motMinh: boolean, nghiengViet = false): boolean {
  const t = tu.map((w) => w.toLowerCase().replace(/['’]/g, ''));
  if (t.some((w) => laTuAnh(w))) return true;
  const anh = t.filter((w) => ANH_NGAN.has(w)).length;
  const viet = t.filter((w) => VIET_KHONG_DAU.has(w)).length;
  // Lựa chọn của câu hỏi nghĩa tiếng Việt (đa số lựa chọn có dấu): "To" là "to lớn", không phải giới từ "to" —
  // chỉ đọc Anh khi có từ tiếng Anh ngắn rõ ràng ("Hi, Ben.").
  if (nghiengViet) return anh > 0 && anh >= viet;
  if (anh > viet) return motMinh || t.length >= 2; // một từ "an" lẻ giữa câu Việt ("an toàn") vẫn là tiếng Việt
  if (viet > anh) return false;
  return motMinh; // không rõ (tên riêng lạ…): đứng một mình trong khoá tiếng Anh thì đọc Anh, giữa câu Việt thì đọc Việt
}

/** Dấu nháy đơn ở vị trí i có phải dấu nháy của từ (I'm, Mai's) — tức là KHÔNG phải ngoặc. */
function nhayTrongTu(s: string, i: number): boolean {
  return /\p{L}/u.test(s[i - 1] ?? '') && /\p{L}/u.test(s[i + 1] ?? '');
}

/** Cắt thành các mẩu [trong nháy | ngoài nháy]. */
function catTheoNhay(s: string): { text: string; trongNhay: boolean }[] {
  const ra: { text: string; trongNhay: boolean }[] = [];
  let dau = 0;
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    let dong = -1;
    if (c === '"' || c === '“') {
      dong = s.slice(i + 1).search(/["”]/);
      if (dong >= 0) dong += i + 1;
    } else if ((c === "'" || c === '‘') && !nhayTrongTu(s, i) && /\S/.test(s[i + 1] ?? '')) {
      // Nháy đóng: nháy đơn không nằm giữa hai chữ cái, sau nó là hết câu / khoảng trắng / dấu câu. Lấy nháy đóng XA NHẤT mà
      // đoạn ở giữa chưa có chữ tiếng Việt — để "'… on Teachers' Day?'" không bị cắt ở nháy sở hữu cách của Teachers'.
      for (let j = i + 1; j < s.length; j++) {
        if (CO_DAU.test(s[j])) break;
        if ((s[j] === "'" || s[j] === '’') && !nhayTrongTu(s, j) && /^($|[\s.,!?;:)\]—–-])/.test(s.slice(j + 1, j + 2) || '')) {
          dong = j;
        }
      }
    }
    if (dong > i) {
      if (i > dau) ra.push({ text: s.slice(dau, i), trongNhay: false });
      ra.push({ text: s.slice(i + 1, dong), trongNhay: true });
      i = dong + 1;
      dau = i;
    } else i++;
  }
  if (dau < s.length) ra.push({ text: s.slice(dau), trongNhay: false });
  return ra;
}

/** Ngoài nháy: chia theo cụm chữ không dấu. */
function tachNgoaiNhay(s: string, day: (t: string, l: 'en' | 'vi') => void, motMinh = false, nghiengViet = false) {
  // Token: từ (có thể có nháy trong từ) | phần còn lại (khoảng trắng, dấu câu, số, [b1]…)
  // Ô trống [b1] là ký hiệu trung tính — chữ "b" bên trong không phải một từ.
  const tokens = s.match(/\[b\d+\]|[A-Za-zÀ-ỹ]+(?:['’][A-Za-zÀ-ỹ]+)*|[^A-Za-zÀ-ỹ[]+|\[/g) ?? [];
  type Cum = { toks: string[]; viet: boolean };
  const cums: Cum[] = [];
  let choSau = ''; // phần từ dấu "(" trở đi: thuộc cụm ĐỨNG SAU ("(4 giờ 45…" là tiếng Việt, không dính vào câu Anh trước)
  for (const tk of tokens) {
    const laChu = CHU.test(tk) && !/^\[b\d+\]$/.test(tk);
    const viet = laChu && CO_DAU.test(tk);
    const cuoi = cums[cums.length - 1];
    if (!laChu) {
      // khoảng trắng / dấu câu / số: dính vào cụm trước (giữ ngữ điệu), trừ phần sau "(".
      const mo = choSau ? 0 : tk.indexOf('(');
      const truoc = choSau ? '' : mo >= 0 ? tk.slice(0, mo) : tk;
      choSau += choSau ? tk : mo >= 0 ? tk.slice(mo) : '';
      if (truoc) {
        if (cuoi) cuoi.toks.push(truoc);
        else cums.push({ toks: [truoc], viet: true });
      }
      continue;
    }
    const lay = choSau ? [choSau, tk] : [tk];
    const moNgoac = !!choSau; // sau "(" luôn là cụm mới: gợi ý "(bay)" xét riêng, không dính vào câu Anh trước
    choSau = '';
    if (cuoi && cuoi.viet === viet && !moNgoac) cuoi.toks.push(...lay);
    else cums.push({ toks: lay, viet });
  }
  if (choSau) {
    const cuoi = cums[cums.length - 1];
    if (cuoi) cuoi.toks.push(choSau);
    else cums.push({ toks: [choSau], viet: true });
  }
  for (const c of cums) {
    const text = c.toks.join('');
    if (c.viet) day(text, 'vi');
    else {
      const tu = c.toks.filter((t) => CHU.test(t));
      day(text, cumLaAnh(tu, motMinh, nghiengViet) ? 'en' : 'vi');
    }
  }
}

/** `cungLuaChon`: các lựa chọn khác của cùng câu hỏi (khi đọc một lựa chọn) — để đoán lựa chọn không dấu là Anh hay Việt. */
export function tachGiongAnhViet(text: string, cungLuaChon: string[] = []): DoanDoc[] {
  const s = String(text ?? '');
  if (!s.trim()) return [];
  const ra: DoanDoc[] = [];
  const day = (t: string, lang: 'en' | 'vi') => {
    if (!t) return;
    const cuoi = ra[ra.length - 1];
    // Mẩu không có chữ/số (dấu câu, khoảng trắng) dính vào mẩu trước.
    if (!/[\p{L}\p{N}]/u.test(t)) {
      if (cuoi) cuoi.text += t;
      return;
    }
    if (cuoi && cuoi.lang === lang) cuoi.text += t;
    else ra.push({ text: t, lang });
  };
  if (!CO_DAU.test(s)) {
    // Cả đoạn không dấu (thường là lựa chọn): xét như một cụm đứng một mình.
    const coDau = cungLuaChon.filter((x) => CO_DAU.test(x)).length;
    tachNgoaiNhay(s, day, true, cungLuaChon.length > 0 && coDau * 2 >= cungLuaChon.length);
  } else {
    for (const m of catTheoNhay(s)) {
      if (m.trongNhay && !CO_DAU.test(m.text) && CHU.test(m.text)) {
        // Trong nháy là tiếng Anh, trừ từ tiếng Việt không dấu được trích ra ("như \"hoa\"", "'ca'").
        const tu = m.text.match(/[A-Za-zÀ-ỹ]+(?:['’][A-Za-zÀ-ỹ]+)*/g) ?? [];
        day(m.text, cumLaAnh(tu, true) ? 'en' : 'vi');
      }
      else tachNgoaiNhay(m.text, day);
    }
  }
  return ra.map((d) => ({ ...d, text: d.text.replace(/\s+/g, ' ').trim() })).filter((d) => /[\p{L}\p{N}]/u.test(d.text));
}

/** Làm sạch đoạn tiếng Anh trước khi đọc: ô trống [b1] đọc "blank", bỏ ký hiệu máy đọc thành chữ. Giữ nguyên số (giọng Anh tự đọc). */
export function lamSachTiengAnh(t: string): string {
  return t
    .replace(/\[b\d+\]/g, ' blank ')
    .replace(/_{2,}/g, ' blank ')
    .replace(/[—–]/g, ', ')
    .replace(/[→/]/g, ', ')
    .replace(/[()[\]{}"“”]/g, ' ')
    // nháy đơn đứng rời (mở / đóng trích dẫn) bỏ đi; nháy trong từ (I'm, don't) giữ
    .replace(/(^|[^\p{L}])['‘’]|['‘’](?=[^\p{L}]|$)/gu, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Google TTS nhận ~200 ký tự / lần: chia theo câu rồi theo từ, mỗi mẩu ≤ max. */
export function chiaDoan(t: string, max = 180): string[] {
  const ra: string[] = [];
  let cur = '';
  for (const cau of t.match(/[^.!?]+[.!?]*\s*/g) ?? [t]) {
    if ((cur + cau).length <= max) { cur += cau; continue; }
    if (cur.trim()) ra.push(cur.trim());
    cur = '';
    if (cau.length <= max) { cur = cau; continue; }
    for (const w of cau.split(/\s+/)) {
      if ((cur + ' ' + w).trim().length > max) { if (cur.trim()) ra.push(cur.trim()); cur = w; }
      else cur = `${cur} ${w}`.trim();
    }
  }
  if (cur.trim()) ra.push(cur.trim());
  return ra;
}

/** Các mẩu để đọc nối tiếp (speakSequence): đoạn Việt qua `xuLyViet` (đọc số, ký hiệu…), đoạn Anh làm sạch nhẹ; mỗi mẩu ≤ 180 ký tự. */
export function cacMauDoc(
  text: string,
  xuLyViet: (t: string) => string,
  cungLuaChon: string[] = [],
): { text: string; lang: 'en' | 'vi' }[] {
  return tachGiongAnhViet(text, cungLuaChon)
    .flatMap((d) => chiaDoan(d.lang === 'vi' ? xuLyViet(d.text) : lamSachTiengAnh(d.text)).map((t) => ({ text: t, lang: d.lang })))
    .map((m) => ({ ...m, text: m.text.replace(/^[\s—–\-,.:;!?]+/, '') })) // mẩu không mở đầu bằng dấu câu ("— Mùa hè…")
    .filter((m) => /[\p{L}\p{N}]/u.test(m.text));
}
