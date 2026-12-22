/* Kiểm ví sao chung (thuongSao): trần ngày theo nguồn, mỗi đề một lần, không chọn bé thì không cộng.
 * Chạy: npm run kiem:sao */
const kho = new Map<string, string>();
const suKien: { type: string; detail: unknown }[] = [];
Object.assign(globalThis, {
  localStorage: {
    getItem: (k: string) => kho.get(k) ?? null,
    setItem: (k: string, v: string) => void kho.set(k, v),
  },
  window: { dispatchEvent: (e: { type: string; detail: unknown }) => void suKien.push({ type: e.type, detail: e.detail }) },
});

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { TRAN_SAO_NGAY, catTheoTran, getStarState, thuongSao, saoDaNhanHomNay } = require('../app/lib/stars') as typeof import('../app/lib/stars');

let loi = 0;
const kiem = (dk: boolean, msg: string) => {
  if (!dk) {
    loi++;
    console.error('✗', msg);
  }
};

kiem(catTheoTran(12, 25, 30) === 5, 'còn 5 sao dưới trần thì chỉ cộng 5');
kiem(catTheoTran(12, 30, 30) === 0, 'chạm trần thì không cộng');
kiem(catTheoTran(4.7, 0, 30) === 4, 'làm tròn xuống');

kiem(thuongSao(0, 'trieu-phu', 10) === 0, 'chưa chọn bé thì không cộng');

// Triệu phú: 3 ván 12 sao, trần 30 → 12 + 12 + 6, ván thứ 4 = 0
const tp = [1, 2, 3, 4].map(() => thuongSao(7, 'trieu-phu', 12));
kiem(JSON.stringify(tp) === '[12,12,6,0]', `trần Triệu phú 30/ngày, được ${JSON.stringify(tp)}`);
kiem(saoDaNhanHomNay(7, 'trieu-phu') === TRAN_SAO_NGAY['trieu-phu'], 'đếm sao đã nhận hôm nay');
kiem((suKien.at(-1)?.detail as { hetTran?: boolean })?.hetTran === true, 'hết trần thì báo để hiện câu "đã nhận đủ"');

// Trần tính riêng từng nguồn: Triệu phú hết không chặn đề thi
kiem(thuongSao(7, 'de-thi', 13, { khoa: 'de:/thi-lop-1/toan-hoc-ki-1-de-1' }) === 13, 'đề thi vẫn được cộng khi Triệu phú hết trần');
kiem(thuongSao(7, 'de-thi', 13, { khoa: 'de:/thi-lop-1/toan-hoc-ki-1-de-1' }) === 0, 'làm lại cùng đề không cộng lần hai');
kiem(thuongSao(7, 'de-thi', 9, { khoa: 'de:/thi-lop-1/toan-hoc-ki-1-de-2' }) === 9, 'đề khác vẫn cộng');

const v = getStarState(7);
kiem(v.balance === 30 + 13 + 9 && v.earned === v.balance, `ví = 52 sao, được ${v.balance}`);
kiem(v.awarded.includes('de:/thi-lop-1/toan-hoc-ki-1-de-1'), 'khoá đề lưu trong awarded để đồng bộ lên máy chủ');
kiem(getStarState(8).balance === 0, 'bé khác không bị cộng nhầm');

// Sang ngày mới thì trần mở lại
const raw = JSON.parse(kho.get('bhh_stars_ngay_v1')!);
raw['7'].ngay = '2000-1-1';
kho.set('bhh_stars_ngay_v1', JSON.stringify(raw));
kiem(thuongSao(7, 'trieu-phu', 12) === 12, 'ngày mới được cộng lại');

console.log(loi ? `${loi} lỗi` : '✓ ví sao chung: 15 kiểm tra đạt');
process.exit(loi ? 1 : 0);
