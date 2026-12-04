/* Kiểm bộ máy gợi ý Gia sư: mọi bài sinh ra đều có các bước dẫn tới đúng đáp án. Chạy: npm run kiem:gia-dinh */
import { cacBuoc, ketQua, loiGiai, nhanXetSai, sinhBai, type BaiToan } from '../app/lib/giaSu';

let loi = 0;
const kiem = (dk: boolean, msg: string) => {
  if (!dk) {
    loi++;
    console.error('✗', msg);
  }
};

// 38 + 25: 8+5=13 viết 3 nhớ 1; 3+2+1=6 → 63
const p: BaiToan = { a: 38, b: 25, op: '+' };
const b = cacBuoc(p);
kiem(b.length === 2 && b[0].dapAn === 13 && b[1].dapAn === 6, '38+25 phải có 2 bước 13 và 6');
kiem(b[1].hoi.includes('+ 1 (nhớ)'), 'bước hàng chục phải nhắc nhớ 1');
kiem(JSON.stringify(b[1].bang?.ketQua) === '[3,6]', 'bảng cột 38+25 phải là 63');
kiem(nhanXetSai(p, 53).includes('quên nhớ'), '53 là lỗi quên nhớ');
kiem(loiGiai(p).at(-1) === 'Vậy 38 + 25 = 63.', 'lời giải cuối');

// 52 - 27: mượn → 12-7=5; 5-2-1=2 → 25
const t = cacBuoc({ a: 52, b: 27, op: '-' });
kiem(t[0].dapAn === 5 && t[1].dapAn === 2, '52-27 phải là 5 rồi 2');

// 47 × 3: 7×3=21 viết 1 nhớ 2; 4×3+2=14 → 141
const n = cacBuoc({ a: 47, b: 3, op: '×' });
kiem(n[0].dapAn === 21 && n[1].dapAn === 14 && JSON.stringify(n[1].bang?.ketQua) === '[1,4,1]', '47×3 = 141');

// 96 : 4: 9:4=2 dư 1; 16:4=4 → 24
const c = cacBuoc({ a: 96, b: 4, op: ':' });
kiem(c[0].dapAn === 2 && c[1].dapAn === 4, '96:4 = 24');

// Ngẫu nhiên: số các bước khớp đáp án cuối
for (const lop of [1, 2, 3, 4, 5]) {
  for (let i = 0; i < 2000; i++) {
    const x = sinhBai(lop);
    const kq = ketQua(x);
    kiem(Number.isInteger(kq) && kq >= 0, `lớp ${lop}: ${x.a}${x.op}${x.b} ra số không hợp lệ`);
    if (lop === 2 && x.op === '+') kiem((x.a % 10) + (x.b % 10) >= 10 && kq < 100, `lớp 2 cộng phải có nhớ và <100: ${x.a}+${x.b}`);
    if (lop === 2 && x.op === '-') kiem(x.a % 10 < x.b % 10 && kq > 0, `lớp 2 trừ phải có nhớ: ${x.a}-${x.b}`);
    const bs = cacBuoc(x);
    if (x.op === '+' || x.op === '-' || x.op === '×') {
      const bang = bs.at(-1)?.bang;
      const so = Number((bang?.ketQua ?? []).map((d) => d ?? 0).reverse().join(''));
      kiem(so === kq, `lớp ${lop}: bảng cột ${x.a}${x.op}${x.b} ra ${so}, đúng là ${kq}`);
    } else {
      kiem(bs.length > 0, `lớp ${lop}: chia không có bước`);
    }
    if (loi > 10) break;
  }
}

if (loi) {
  console.error(`✗ ${loi} lỗi`);
  process.exit(1);
}
console.log('✓ Gia sư: mọi bước dẫn tới đúng đáp án');

/* ── Chấm đọc ── */
import { chamDoc } from '../app/lib/chamDoc';
{
  const a = chamDoc('Nhà em có bốn người.', 'nhà em có bốn người');
  if (a.diem !== 100) { console.error('✗ đọc đúng hết phải 100, ra', a.diem); process.exit(1); }
  const b = chamDoc('Nhà em có bốn người.', 'nhà em có bổn người');
  if (b.diem !== 80 || b.tuSai.join() !== 'bốn') { console.error('✗ sai thanh "bốn" phải trừ điểm', b); process.exit(1); }
  const c = chamDoc('Con mèo có bộ lông màu vàng.', 'con mèo có lông màu vàng');
  if (c.diem !== 86 || c.tuSai.join() !== 'bộ') { console.error('✗ đọc sót "bộ" phải khớp phần sau', c); process.exit(1); }
  const d = chamDoc('Sáng nay trời nắng đẹp.', 'ờ sáng sáng nay trời nắng đẹp lắm');
  if (d.diem !== 100) { console.error('✗ đọc thừa/lặp không trừ điểm', d); process.exit(1); }
  console.log('✓ Chấm đọc: khớp từng tiếng, giữ dấu thanh');
}

/* ── Ôn thi theo vòng ── */
import { CAU_MOI_VONG, CUOC_THI, deTheoDang, deVong, SO_VONG, type CuocThi } from '../app/lib/onThi';
{
  let sai = 0;
  const bao = (m: string) => { if (sai++ < 10) console.error('✗', m); };
  for (const cuoc of Object.keys(CUOC_THI) as CuocThi[]) {
    for (let lop = 1; lop <= 5; lop++) {
      for (let v = 1; v <= SO_VONG; v++) {
        const de = deVong(cuoc, lop, v);
        if (de.length !== CAU_MOI_VONG) bao(`${cuoc} lớp ${lop} vòng ${v}: ${de.length} câu`);
        if (JSON.stringify(de) !== JSON.stringify(deVong(cuoc, lop, v))) bao(`${cuoc} lớp ${lop} vòng ${v}: đề không cố định`);
        for (const c of de) {
          if (c.dung < 0 || c.dung >= c.lc.length) bao(`${cuoc}: đáp án ngoài lựa chọn — ${c.de}`);
          if (new Set(c.lc).size !== c.lc.length) bao(`${cuoc}: lựa chọn trùng — ${c.de} ${c.lc}`);
          if (cuoc === 'toan' && c.kieu === 'chon') {
            const bt = c.de.replace(' = ?', '').replace('×', '*').replace(':', '/');
            // eslint-disable-next-line no-eval
            if (String(eval(bt)) !== c.lc[c.dung]) bao(`toán sai đáp án: ${c.de} → ${c.lc[c.dung]}`);
          }
          if (cuoc === 'toan' && c.kieu === 'sap-xep') {
            const ds = c.lc[c.dung].split(', ').map(Number);
            if (ds.some((x, k) => k && x < ds[k - 1])) bao(`sắp xếp sai: ${c.lc[c.dung]}`);
          }
        }
      }
      for (const d of CUOC_THI[cuoc].dang) if (deTheoDang(cuoc, lop, d.ma, 'x').length !== CAU_MOI_VONG) bao(`${cuoc} dạng ${d.ma} thiếu câu`);
    }
  }
  if (sai) { console.error(`✗ Ôn thi: ${sai} lỗi`); process.exit(1); }
  console.log('✓ Ôn thi: 3 môn × 5 lớp × 10 vòng đủ câu, đáp án hợp lệ, đề cố định');
}

/* ── Thẻ "Cô dạy thế này" ── */
import { theCoDay } from '../app/lib/coDay';
{
  const ca: [string, string, string | null][] = [
    ['Bài 20: Phép cộng (có nhớ) số có hai chữ số với số có hai chữ số', 'math', 'Cộng có nhớ / qua 10'],
    ['Bài 11: Phép trừ (qua 10) trong phạm vi 20', 'math', 'Trừ có nhớ / qua 10'],
    ['Bài 5: Ôn tập phép cộng, phép trừ (không nhớ) trong phạm vi 100', 'math', 'Cộng, trừ cơ bản'],
    ['Bài 9: Bảng nhân 6, bảng chia 6', 'math', 'Bảng nhân, bảng chia'],
    ['Bài 34: Xem giờ đúng trên đồng hồ', 'math', 'Xem giờ, xem lịch'],
    ['Bài 6: Luyện tập chung', 'math', null],
    ['Bài 27: Thực hành gấp, cắt, ghép, xếp hình. Vẽ đoạn thẳng', 'math', 'Hình học'],
    ['Bài 26: Đơn vị đo độ dài', 'math', 'Đo lường, đơn vị'],
    ['Bài 7: Đo góc, đơn vị đo góc', 'math', 'Hình học'],
    ['Bài 1: Chữ B b', 'language', 'Âm, vần lớp 1'],
    ['Bài 31: Vần an, ân, ăn', 'language', 'Âm, vần lớp 1'],
    ['Bài 28: Luyện tập chính tả', 'language', 'Chính tả'],
    ['Bài 9: Cô giáo lớp em', 'language', 'Tập đọc và viết'],
    ['Bài 3: How Are You?', 'english', 'Tiếng Anh tiểu học'],
  ];
  const sai = ca.filter(([t, m, k]) => (theCoDay(t, m)?.chuDe ?? null) !== k);
  if (sai.length) {
    sai.forEach(([t, m, k]) => console.error(`✗ Thẻ cô dạy: "${t}" (${m}) ra "${theCoDay(t, m)?.chuDe}", cần "${k}"`));
    process.exit(1);
  }
  console.log(`✓ Thẻ "Cô dạy thế này": ${ca.length} bài mẫu khớp đúng chủ đề`);
}
