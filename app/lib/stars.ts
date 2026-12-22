/**
 * Ví "sao" ⭐ của bé — phần thưởng nhìn thấy được khi hoàn thành bài, dùng để mở
 * khoá bộ sưu tập (nhãn dán, thú cưng…). Lưu localStorage theo từng bé nên chạy cho
 * cả khách chưa đăng nhập và hoạt động offline (PWA). Không phụ thuộc backend.
 *
 * Chống "cày" sao: mỗi bài tập (lessonId:exerciseNumber) chỉ thưởng MỘT lần đầu hoàn
 * thành; làm lại không cộng thêm (vẫn khuyến khích luyện tập nhưng không lạm phát sao).
 */

const KEY = 'bhh_stars_v1';

export type StarState = {
  balance: number; // sao đang có (đã trừ khi mua)
  earned: number; // tổng sao từng kiếm
  awarded: string[]; // các bài đã thưởng: "lessonId:exerciseNumber"
};

type Store = Record<string, StarState>;

export const STARS_EVENT = 'bhh:stars';

function read(): Store {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') as Store;
  } catch {
    return {};
  }
}

function write(store: Store) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
    window.dispatchEvent(new CustomEvent(STARS_EVENT));
  } catch {
    /* ignore */
  }
}

function blank(): StarState {
  return { balance: 0, earned: 0, awarded: [] };
}

export function getStarState(childId: number): StarState {
  const s = read()[String(childId)];
  return s ? { balance: s.balance || 0, earned: s.earned || 0, awarded: s.awarded || [] } : blank();
}

export function getStars(childId: number): number {
  return getStarState(childId).balance;
}

/** Số sao thưởng cho một bài dựa trên điểm (0–100). Luôn có sao để bé thấy được khích lệ. */
export function starsForScore(score: number): number {
  let stars = 3; // hoàn thành
  if (score >= 80) stars += 2; // làm tốt
  if (score >= 100) stars += 2; // trọn vẹn
  return stars;
}

/**
 * Thưởng sao khi hoàn thành một bài tập. Trả về số sao vừa cộng (0 nếu đã thưởng trước đó).
 */
export function awardForExercise(childId: number, lessonId: number, exerciseNumber: number, score: number): number {
  const store = read();
  const key = String(childId);
  const state = store[key] ? { ...blank(), ...store[key] } : blank();
  const tag = `${lessonId}:${exerciseNumber}`;
  if (state.awarded.includes(tag)) return 0;
  const gain = starsForScore(score);
  state.awarded = [...state.awarded, tag];
  state.balance += gain;
  state.earned += gain;
  store[key] = state;
  write(store);
  return gain;
}

/** Cộng sao thưởng (vd hoàn thành nhiệm vụ tuần) — không dedupe theo bài. */
export function addStars(childId: number, amount: number): number {
  if (amount <= 0) return getStars(childId);
  const store = read();
  const key = String(childId);
  const state = store[key] ? { ...blank(), ...store[key] } : blank();
  state.balance += amount;
  state.earned += amount;
  store[key] = state;
  write(store);
  return state.balance;
}

/** Trừ sao khi mua vật phẩm. Trả về true nếu đủ sao và đã trừ. */
export function spendStars(childId: number, amount: number): boolean {
  const store = read();
  const key = String(childId);
  const state = store[key] ? { ...blank(), ...store[key] } : blank();
  if (state.balance < amount) return false;
  state.balance -= amount;
  store[key] = state;
  write(store);
  return true;
}

/** Ghi đè trạng thái ví của một bé (dùng khi gộp với máy chủ — xem dongBoVi.ts). */
export function setStarState(childId: number, s: StarState) {
  const store = read();
  store[String(childId)] = { balance: Math.max(0, s.balance), earned: s.earned, awarded: s.awarded };
  write(store);
}

/* ── Sao từ trò chơi, đề thi, Triệu phú nhí… (ngoài bài học) ─────────────────────────────
 * Trước đây chỉ bài học và vài trò cộng sao, nên phần bé chơi nhiều nhất (Triệu phú nhí)
 * không làm Làng của bé lớn lên. Mỗi nguồn có trần sao MỖI NGÀY để bé không "cày" một trò
 * cả buổi: chơi tiếp vẫn vui, chỉ không cộng thêm. `khoa` (nếu có) = chỉ thưởng MỘT lần
 * cho mục đó (vd một đề thi), lưu chung danh sách `awarded` nên đổi máy vẫn nhớ. */

export type NguonSao = 'trieu-phu' | 'de-thi' | 'tro-choi' | 'thi-dau';

/** Trần sao mỗi ngày cho từng nguồn — một bài học trọn vẹn được 7 sao để so. */
export const TRAN_SAO_NGAY: Record<NguonSao, number> = {
  'trieu-phu': 30,
  'de-thi': 40,
  'tro-choi': 25,
  'thi-dau': 20,
};

/** Sự kiện để lớp "+N sao" (SaoBayLen) hiện lên ở bất kỳ trang nào. */
export const SAO_MOI_EVENT = 'bhh:sao-moi';
export type SaoMoi = { soSao: number; nguon: NguonSao; lyDo?: string; hetTran?: boolean };

const KEY_NGAY = 'bhh_stars_ngay_v1';
type DaNhanNgay = Record<string, { ngay: string; theoNguon: Partial<Record<NguonSao, number>> }>;

function homNay(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/** Số sao đã nhận hôm nay từ một nguồn (để hiện "hôm nay còn nhận được N sao"). */
export function saoDaNhanHomNay(childId: number, nguon: NguonSao): number {
  try {
    const all = JSON.parse(localStorage.getItem(KEY_NGAY) || '{}') as DaNhanNgay;
    const c = all[String(childId)];
    return c && c.ngay === homNay() ? (c.theoNguon[nguon] ?? 0) : 0;
  } catch {
    return 0;
  }
}

/** Phần còn được cộng sau khi áp trần ngày — thuần, để kiểm thử. */
export function catTheoTran(muon: number, daNhan: number, tran: number): number {
  return Math.max(0, Math.min(Math.floor(muon), tran - daNhan));
}

/**
 * Thưởng sao cho bé đang học. Trả về số sao thật sự cộng (0 khi chưa chọn bé, đã thưởng
 * `khoa` này rồi, hoặc hôm nay đã chạm trần của nguồn).
 */
export function thuongSao(childId: number, nguon: NguonSao, muon: number, o: { khoa?: string; lyDo?: string } = {}): number {
  if (typeof window === 'undefined' || !childId || !(muon > 0)) return 0;
  const store = read();
  const key = String(childId);
  const state = store[key] ? { ...blank(), ...store[key] } : blank();
  if (o.khoa && state.awarded.includes(o.khoa)) return 0;

  let all: DaNhanNgay = {};
  try {
    all = JSON.parse(localStorage.getItem(KEY_NGAY) || '{}') as DaNhanNgay;
  } catch {
    all = {};
  }
  const ngay = homNay();
  const c = all[key]?.ngay === ngay ? all[key] : { ngay, theoNguon: {} };
  const daNhan = c.theoNguon[nguon] ?? 0;
  const gain = catTheoTran(muon, daNhan, TRAN_SAO_NGAY[nguon]);
  if (gain <= 0) {
    window.dispatchEvent(new CustomEvent<SaoMoi>(SAO_MOI_EVENT, { detail: { soSao: 0, nguon, lyDo: o.lyDo, hetTran: true } }));
    return 0;
  }
  if (o.khoa) state.awarded = [...state.awarded, o.khoa];
  state.balance += gain;
  state.earned += gain;
  store[key] = state;
  c.theoNguon[nguon] = daNhan + gain;
  all[key] = c;
  try {
    localStorage.setItem(KEY_NGAY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
  write(store);
  window.dispatchEvent(new CustomEvent<SaoMoi>(SAO_MOI_EVENT, { detail: { soSao: gain, nguon, lyDo: o.lyDo } }));
  return gain;
}
