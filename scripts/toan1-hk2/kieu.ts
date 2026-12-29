/* Toán lớp 1 học kì 2 (Bài 21–40): mỗi bài 3 chặng × 10 câu.
 * File bai/bNN.ts chỉ soạn câu bằng các hàm dưới đây; tao.ts vẽ hình, đẩy ảnh, xuất noi-dung.json
 * để api-hoccungbe (src/database/noi-dung/toan1-hk2.ts) ghi vào bảng quizzes.
 *
 * Định dạng dữ liệu bám trình làm bài app/components/edu/QuizPlayPage.tsx:
 *  single_choice   options [{key:'A',text}] · đáp án "B"
 *  multiple_choice options như trên       · đáp án ["A","C"]
 *  true_false      options null           · đáp án true/false
 *  fill_blank      đề có [b1] [b2]        · options [{key:'b1',text:'?'}] · đáp án {b1:'7'}
 *  matching        options [{key,text,imageUrl?,pair}] · đáp án {key: pair}
 *  drag_drop       options [{key,text}]   · đáp án ["C","A","B"] (thứ tự đúng)
 *  puzzle          slot_/token_           · đáp án {slot_1:'token_x'}
 *  number_line     min/max/step/hidden    · đáp án ["13","16"]
 *  table_fill      headers + rN "a|_k1"   · đáp án {k1:'6'}
 *  chon_o          cot/kieu/dau/cuoi + ô oN {text, imageUrl?} · đáp án ["o1","o6"] hoặc {dem:14}
 */

export type Chang = 1 | 2 | 3;
/** Hình: thân SVG vẽ trên khung `w × h` (mặc định 320 × 160). Ảnh kho gọi bằng anh('apple', …). */
export type Hinh = { w?: number; h?: number; ve: string };

export type Cau = {
  chang: Chang;
  questionType:
    | 'single_choice'
    | 'multiple_choice'
    | 'true_false'
    | 'fill_blank'
    | 'matching'
    | 'drag_drop'
    | 'puzzle'
    | 'number_line'
    | 'table_fill'
    | 'chon_o';
  questionText: string;
  optionsJson: unknown;
  correctAnswerJson: unknown;
  explanation: string;
  hinh?: Hinh;
  /** Hình cho từng lựa chọn / vế nối (thay cho chữ), theo thứ tự lựa chọn. */
  hinhLuaChon?: (Hinh | null)[];
};

export type Bai = { so: number; ten: string; cau: Cau[] };

const KHOA = 'ABCDEFGH';
type Them = { hinh?: Hinh; giai: string };

/** Chọn 1 đáp án. `dung` là vị trí (0-based) trong `lc`. */
export function chon(chang: Chang, de: string, lc: string[], dung: number, t: Them, hinhLuaChon?: Hinh[]): Cau {
  if (dung < 0 || dung >= lc.length) throw new Error(`chon: đáp án ngoài danh sách — ${de}`);
  return {
    chang,
    questionType: 'single_choice',
    questionText: de,
    optionsJson: lc.map((text, i) => ({ key: KHOA[i], text })),
    correctAnswerJson: KHOA[dung],
    explanation: t.giai,
    hinh: t.hinh,
    hinhLuaChon,
  };
}

/** Chọn nhiều đáp án. */
export function chonNhieu(chang: Chang, de: string, lc: string[], dung: number[], t: Them): Cau {
  if (!dung.length) throw new Error(`chonNhieu: chưa có đáp án — ${de}`);
  return {
    chang,
    questionType: 'multiple_choice',
    questionText: de,
    optionsJson: lc.map((text, i) => ({ key: KHOA[i], text })),
    correctAnswerJson: [...dung].sort((a, b) => a - b).map((i) => KHOA[i]),
    explanation: t.giai,
    hinh: t.hinh,
  };
}

export function dungSai(chang: Chang, de: string, dung: boolean, t: Them): Cau {
  return { chang, questionType: 'true_false', questionText: de, optionsJson: null, correctAnswerJson: dung, explanation: t.giai, hinh: t.hinh };
}

/** Điền số: viết ô trống bằng ___ trong đề, `dap` theo thứ tự ô. */
export function dien(chang: Chang, de: string, dap: (string | number)[], t: Them): Cau {
  let i = 0;
  const text = de.replace(/___/g, () => `[b${++i}]`);
  if (i !== dap.length) throw new Error(`dien: ${i} ô nhưng ${dap.length} đáp án — ${de}`);
  return {
    chang,
    questionType: 'fill_blank',
    questionText: text,
    optionsJson: dap.map((_, k) => ({ key: `b${k + 1}`, text: '?' })),
    correctAnswerJson: Object.fromEntries(dap.map((d, k) => [`b${k + 1}`, String(d)])),
    explanation: t.giai,
    hinh: t.hinh,
  };
}

/** Nối: cặp [vế trái, vế phải]. Vế phải hiện xáo trộn. */
export function noi(chang: Chang, de: string, cap: [string, string][], t: Them, hinhTrai?: Hinh[]): Cau {
  const phai = new Set(cap.map((c) => c[1]));
  if (phai.size !== cap.length) throw new Error(`noi: vế phải trùng — ${de}`);
  return {
    chang,
    questionType: 'matching',
    questionText: de,
    optionsJson: cap.map(([trai, p], i) => ({ key: KHOA[i], text: trai, pair: p })),
    correctAnswerJson: Object.fromEntries(cap.map(([, p], i) => [KHOA[i], p])),
    explanation: t.giai,
    hinh: t.hinh,
    hinhLuaChon: hinhTrai,
  };
}

/** Sắp xếp: `dungThuTu` là danh sách theo thứ tự đúng; hiện ra sẽ bị xáo. */
export function xep(chang: Chang, de: string, dungThuTu: string[], t: Them): Cau {
  // Thứ tự soạn trong options xáo cố định (để dữ liệu không lộ đáp án), đáp án là thứ tự khoá đúng.
  const tron = dungThuTu.map((text, i) => ({ text, i })).sort((a, b) => ((a.i * 7 + 3) % dungThuTu.length) - ((b.i * 7 + 3) % dungThuTu.length));
  const opts = tron.map((o, k) => ({ key: KHOA[k], text: o.text }));
  const dap = dungThuTu.map((text) => opts.find((o) => o.text === text)!.key);
  return { chang, questionType: 'drag_drop', questionText: de, optionsJson: opts, correctAnswerJson: dap, explanation: t.giai, hinh: t.hinh };
}

/** Ghép thẻ vào chỗ trống: mỗi ô là một nhãn ("Chục: _"), thẻ là các giá trị (có thẻ thừa). */
export function ghep(chang: Chang, de: string, o: { nhan: string; dung: string }[], theThua: string[], t: Them): Cau {
  const the = [...o.map((x) => x.dung), ...theThua];
  const tokens = [...new Set(the)].map((text, i) => ({ key: `token_${i + 1}`, text }));
  const slots = o.map((x, i) => ({ key: `slot_${i + 1}`, text: x.nhan }));
  return {
    chang,
    questionType: 'puzzle',
    questionText: de,
    optionsJson: [...slots, ...tokens.sort((a, b) => a.text.localeCompare(b.text, 'vi'))],
    correctAnswerJson: Object.fromEntries(o.map((x, i) => [`slot_${i + 1}`, tokens.find((k) => k.text === x.dung)!.key])),
    explanation: t.giai,
    hinh: t.hinh,
  };
}

/** Tia số: bé bấm vào các vạch còn thiếu (`an`). */
export function tiaSo(chang: Chang, de: string, min: number, max: number, buoc: number, an: number[], t: Them): Cau {
  return {
    chang,
    questionType: 'number_line',
    questionText: de,
    optionsJson: [
      { key: 'min', text: String(min) },
      { key: 'max', text: String(max) },
      { key: 'step', text: String(buoc) },
      { key: 'hidden', text: an.join('|') },
    ],
    correctAnswerJson: an.map(String),
    explanation: t.giai,
    hinh: t.hinh,
  };
}

/** Bảng: ô trống viết là null trong `hang`, đáp án ở `dap` theo thứ tự ô trống. */
export function bang(chang: Chang, de: string, cot: string[], hang: (string | null)[][], dap: (string | number)[], t: Them): Cau {
  let k = 0;
  const rows = hang.map((h, r) => ({ key: `r${r + 1}`, text: h.map((c) => (c === null ? `_o${++k}` : c)).join('|') }));
  if (k !== dap.length) throw new Error(`bang: ${k} ô trống nhưng ${dap.length} đáp án — ${de}`);
  return {
    chang,
    questionType: 'table_fill',
    questionText: de,
    optionsJson: [{ key: 'headers', text: cot.join('|') }, ...rows],
    correctAnswerJson: Object.fromEntries(dap.map((d, i) => [`o${i + 1}`, String(d)])),
    explanation: t.giai,
    hinh: t.hinh,
  };
}

/** Ô của câu chạm: số/chữ, hoặc ảnh kho (có thể kèm số gắn lên ảnh). */
export type OChon = string | number | { anh: string; t?: string | number } | { tinh: string | number };

/** Chạm ô / đồ vật trên hình. `dung`: vị trí các ô đúng, hoặc { dem: n } = chạm đủ n ô bất kỳ.
 *  kieu 'luoi' = bảng ô có viền (bảng số, mê cung); 'vat' = đồ vật rời (bóng bay, quả táo, ngôi sao). */
export function chonO(
  chang: Chang,
  de: string,
  o: OChon[],
  dung: number[] | { dem: number },
  t: { giai: string; cot: number; kieu?: 'luoi' | 'vat'; dau?: string; cuoi?: string; hinh?: Hinh },
): Cau {
  const meta: Record<string, unknown>[] = [{ key: 'cot', text: String(t.cot) }, { key: 'kieu', text: t.kieu ?? 'luoi' }];
  if (t.dau) meta.push({ key: 'dau', text: '', imageUrl: `kho:${t.dau}` });
  if (t.cuoi) meta.push({ key: 'cuoi', text: '', imageUrl: `kho:${t.cuoi}` });
  // { tinh } = ô chỉ để nhìn, không chạm được (tên thứ trên lịch, ô trống đầu tháng) → key 'x…'.
  const cells = o.map((x, i) =>
    typeof x === 'object' && 'tinh' in x
      ? { key: `x${i + 1}`, text: String(x.tinh) }
      : typeof x === 'object'
        ? { key: `o${i + 1}`, text: x.t != null ? String(x.t) : '', imageUrl: `kho:${x.anh}` }
        : { key: `o${i + 1}`, text: String(x) },
  );
  if (Array.isArray(dung) && dung.some((k) => typeof o[k] === 'object' && 'tinh' in (o[k] as object))) throw new Error(`chonO: đáp án rơi vào ô tĩnh — ${de}`);
  if (Array.isArray(dung) && (!dung.length || dung.some((k) => k < 0 || k >= o.length))) throw new Error(`chonO: đáp án sai vị trí — ${de}`);
  if (!Array.isArray(dung) && (dung.dem < 1 || dung.dem > o.length)) throw new Error(`chonO: số lượng ngoài khoảng — ${de}`);
  return {
    chang,
    questionType: 'chon_o',
    questionText: de,
    optionsJson: [...meta, ...cells],
    correctAnswerJson: Array.isArray(dung) ? [...dung].sort((a, b) => a - b).map((k) => `o${k + 1}`) : { dem: dung.dem },
    explanation: t.giai,
    hinh: t.hinh,
  };
}
