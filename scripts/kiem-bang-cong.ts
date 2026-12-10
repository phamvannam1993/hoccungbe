/* Kiểm bảng cộng trừ tự điền (app/lib/bangCongTuDien.ts). Chạy: npm run kiem:bang-cong */
import { cauDoc, cotTuDien, giaTri, khoaO, oKeTiep, viTriAn } from '../app/lib/bangCongTuDien';

let loi = 0;
const kiem = (dk: boolean, msg: string) => {
  if (!dk) {
    loi++;
    console.error('✗', msg);
  }
};

for (const phep of ['cong', 'tru'] as const) {
  const C = cotTuDien(phep);
  kiem(C.length === 9, `${phep}: 9 cột`);
  kiem(C.flat().length === 54, `${phep}: 54 phép (có ${C.flat().length})`);
  C.forEach((c, i) => {
    kiem(c.length === 10 - i, `${phep} cột ${i + 1}: ${10 - i} dòng`);
    for (const d of c) {
      kiem(d.b === i + 1, `${phep} cột ${i + 1}: số thứ hai là ${i + 1}`);
      kiem(phep === 'cong' ? d.a + d.b === d.kq && d.kq <= 10 : d.a - d.b === d.kq && d.kq >= 0 && d.a <= 10, `${phep}: ${d.a} ${d.b} ${d.kq} sai`);
    }
  });
}
// Đúng như poster: cột +1 từ 0+1 tới 9+1, cột −9 chỉ có 9−9 và 10−9
const cong = cotTuDien('cong');
kiem(cong[0][0].a === 0 && cong[0][9].a === 9, 'cột +1: 0+1 … 9+1');
const tru = cotTuDien('tru');
kiem(tru[8].length === 2 && tru[8][0].a === 9 && tru[8][1].a === 10, 'cột −9: 9−9, 10−9');

// Chế độ: điền kết quả luôn ẩn kq; số còn thiếu ẩn a hoặc b, có cả hai loại
kiem(cong.every((c, i) => c.every((_, j) => viTriAn('kq', i, j) === 'kq')), 'điền kết quả ẩn kq');
const an = cong.flatMap((c, i) => c.map((_, j) => viTriAn('thieu', i, j)));
kiem(an.includes('a') && an.includes('b') && !an.includes('kq'), 'số còn thiếu: ẩn a và b, không ẩn kq');
kiem(viTriAn('thieu', 3, 2) === viTriAn('thieu', 3, 2), 'ẩn cố định theo vị trí');
kiem(giaTri(cong[2][4], 'a') === 4 && giaTri(cong[2][4], 'b') === 3 && giaTri(cong[2][4], 'kq') === 7, 'giaTri 4 + 3 = 7');

// Ô kế tiếp: xuống hết cột rồi sang cột sau, bỏ ô đã xong, quay vòng; xong hết thì null
kiem(JSON.stringify(oKeTiep('cong', 'kq', {}, null)) === '{"cot":0,"dong":0}', 'bắt đầu ở 0 + 1');
kiem(JSON.stringify(oKeTiep('cong', 'kq', {}, { cot: 0, dong: 9 })) === '{"cot":1,"dong":0}', 'hết cột +1 sang 0 + 2');
const xong: Record<string, 1> = { [khoaO('cong', 'kq', 1, 0)]: 1 };
kiem(JSON.stringify(oKeTiep('cong', 'kq', xong, { cot: 0, dong: 9 })) === '{"cot":1,"dong":1}', 'bỏ ô đã xong');
kiem(JSON.stringify(oKeTiep('cong', 'kq', {}, { cot: 8, dong: 1 })) === '{"cot":0,"dong":0}', 'quay vòng về đầu');
const het: Record<string, 1> = {};
cong.forEach((c, i) => c.forEach((_, j) => (het[khoaO('cong', 'kq', i, j)] = 1)));
kiem(oKeTiep('cong', 'kq', het, null) === null, 'xong hết bảng: không còn ô');
kiem(oKeTiep('cong', 'thieu', het, null) !== null, 'chế độ khác có sổ riêng');

kiem(cauDoc(cong[3][3], 'kq') === 'ba cộng bốn bằng mấy', 'đọc: ba cộng bốn bằng mấy');
kiem(cauDoc(tru[1][5], 'b') === 'bảy trừ mấy bằng năm', 'đọc: bảy trừ mấy bằng năm');

if (loi) {
  console.error(`kiem-bang-cong: ${loi} lỗi`);
  process.exit(1);
}
console.log('kiem-bang-cong: tất cả đều đúng');
