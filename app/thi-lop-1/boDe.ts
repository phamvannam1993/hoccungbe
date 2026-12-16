// Dựng dữ liệu cho danh sách đề dạng tab (DanhSachDe) — dùng chung cho /thi-lop-1 … /thi-lop-5.
// Mỗi nhóm đề (NHOM_DE của từng lớp) → một "bộ": tên tab ngắn, ô "Đề n", và gói in chứa bộ đó (tự tìm trong TO_THEO_GOI).

import { getPack } from '../goi-tai-lieu/packs';
import type { BoDe } from './DanhSachDe';
import type { Phieu } from './kieu';

type Nhom = { key: string; title: string; icon: string; desc: string; items: Phieu[] };

const vnd = (n: number) => `${n.toLocaleString('vi-VN')}đ`;

/** Nhãn ô ngắn: "Đề 7" / "Phiếu 3"; tờ không đánh số thì lấy phần cuối tiêu đề. */
export function nhanNgan(slug: string, title: string) {
  const m = /-(de|phieu)-(\d+)$/.exec(slug);
  if (m) return `${m[1] === 'de' ? 'Đề' : 'Phiếu'} ${m[2]}`;
  return title.split(' – ').pop() ?? title;
}

/** Nhãn ngắn từ tiêu đề: bỏ "… lớp n", "Bài tập / Phiếu" ở đầu — vd. "Chính tả · Phiếu 1". */
function nhanTieuDe(title: string) {
  const t = title
    .split(' – ')
    .filter((x) => !/^(Toán|Tiếng Việt) lớp \d+$/.test(x))
    .map((x) => x.replace(/\s*lớp \d+/g, '').replace(/Phiếu số 0*(\d+)/, 'Phiếu $1').replace(/^(Phiếu bài tập|Bài tập|Phiếu(?= \D))\s+/, '').trim())
    .join(' · ');
  return t.charAt(0).toUpperCase() + t.slice(1);
}
/** Nhãn các ô trong một bộ: "Đề n" nếu không trùng; trùng thì lấy theo tiêu đề cho phân biệt được. */
function nhanBo(items: Phieu[]) {
  const ngan = items.map((e) => nhanNgan(e.slug, e.title));
  return ngan.some((x, i) => ngan.indexOf(x) !== i) ? items.map((e) => nhanTieuDe(e.title)) : ngan;
}

const THU_MON = ['toan', 'tieng-viet', 'tieng-anh'];

/** Tên tab: bỏ "Toán – " / "Tiếng Việt – " / "Tiếng Anh – " ở đầu và "(n đề)" ở cuối. */
const tenTabTu = (title: string) => title.replace(/^(Toán|Tiếng Việt|Tiếng Anh)\s*–\s*/, '').replace(/\s*\([^)]*\)\s*$/, '');

/** Đề cuối kì / học kì lên trước đề giữa kì (đúng mùa thi). */
const uuTien = (key: string) => (/hoc-ki|cuoi/.test(key) ? 0 : /on-tap|luyen/.test(key) ? 1 : 2);

export function taoBo(nhom: Nhom[], goiTheo: Record<string, Phieu[]>, opts: { thuTu?: string[]; tenTab?: Record<string, string> } = {}): BoDe[] {
  const thu = (k: string) => (opts.thuTu ? opts.thuTu.indexOf(k) : uuTien(k));
  return nhom
    .filter((n) => n.items.length)
    .map((n, i) => ({ n, i }))
    .sort((a, b) => {
      const ma = THU_MON.indexOf(a.n.items[0].mon);
      const mb = THU_MON.indexOf(b.n.items[0].mon);
      return ma - mb || thu(a.n.key) - thu(b.n.key) || a.i - b.i;
    })
    .map(({ n }) => {
      const slugGoi = Object.keys(goiTheo).find((k) => goiTheo[k].some((p) => p.slug === n.items[0].slug));
      const goi = slugGoi ? getPack(slugGoi) : undefined;
      return {
        key: n.key,
        mon: n.items[0].mon,
        title: n.title,
        tab: opts.tenTab?.[n.key] ?? tenTabTu(n.title),
        icon: n.icon,
        desc: n.desc,
        items: nhanBo(n.items).map((nhan, i) => ({ slug: n.items[i].slug, nhan, title: n.items[i].title })),
        goi: goi ? { slug: goi.slug, title: goi.title, gia: vnd(goi.price) } : undefined,
      };
    });
}
