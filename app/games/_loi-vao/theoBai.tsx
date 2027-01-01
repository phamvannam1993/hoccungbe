// Bài học nào (slug khóa + slug bài) / chủ đề bài tập nào hợp với màn nào của trò nào.
import type { ReactNode } from 'react';
import type { ThongTinMan } from '../_khung/KhungTroChoi';
import * as SoDen100 from '../number-100/data';
import { BieuTuongMan as BtSoDen100 } from '../number-100/Tranh';
import * as DoDai from '../measure-length/data';
import { BieuTuongMan as BtDoDai } from '../measure-length/Tranh';
import * as CongTru from '../add-sub-100/data';
import { BieuTuongMan as BtCongTru, DinhNghiaMau as DefsCongTru } from '../add-sub-100/Tranh';
import * as GioLich from '../time-calendar/data';
import { BieuTuongMan as BtGioLich } from '../time-calendar/Tranh';
import * as OnTap from '../year-review-1/data';
import { BieuTuongMan as BtOnTap } from '../year-review-1/Tranh';
import * as DocTV from '../vietnamese-reading-1/data';
import { BieuTuongMan as BtDocTV } from '../vietnamese-reading-1/Tranh';
import * as VietTV from '../vietnamese-writing-1/data';
import { BieuTuongMan as BtVietTV } from '../vietnamese-writing-1/Tranh';
import * as TiengAnh from '../english-term2-1/data';
import { BieuTuongMan as BtTiengAnh } from '../english-term2-1/Tranh';

/** defs: gradient SVG của trò mà biểu tượng màn tham chiếu (url(#…)) nhưng không tự khai báo. */
type Tro = { ten: string; duongDan: string; man: ThongTinMan[]; bieuTuong: (ma: string) => ReactNode; defs?: () => ReactNode };

export const TRO = {
  'so-den-100': { ten: 'Số đến 100', duongDan: '/tro-choi/so-den-100', man: SoDen100.MAN, bieuTuong: (ma) => <BtSoDen100 ma={ma} /> },
  'do-do-dai': { ten: 'Đo độ dài', duongDan: '/tro-choi/do-do-dai', man: DoDai.MAN, bieuTuong: (ma) => <BtDoDai ma={ma} /> },
  'cong-tru-den-100': { ten: 'Cộng trừ đến 100', duongDan: '/tro-choi/cong-tru-den-100', man: CongTru.MAN, bieuTuong: (ma) => <BtCongTru ma={ma} />, defs: () => <DefsCongTru /> },
  'gio-va-lich': { ten: 'Giờ và lịch', duongDan: '/tro-choi/gio-va-lich', man: GioLich.MAN, bieuTuong: (ma) => BtGioLich(ma) },
  'on-tap-cuoi-nam-lop-1': { ten: 'Ôn tập cuối năm', duongDan: '/tro-choi/on-tap-cuoi-nam-lop-1', man: OnTap.MAN, bieuTuong: (ma) => <BtOnTap ma={ma} /> },
  'van-kho-doc-hieu-lop-1': { ten: 'Vần khó và đọc hiểu', duongDan: '/tro-choi/van-kho-doc-hieu-lop-1', man: DocTV.MAN, bieuTuong: (ma) => BtDocTV(ma) },
  'viet-cau-ke-chuyen-lop-1': { ten: 'Viết câu và kể chuyện', duongDan: '/tro-choi/viet-cau-ke-chuyen-lop-1', man: VietTV.MAN, bieuTuong: (ma) => <BtVietTV ma={ma} /> },
  'tieng-anh-lop-1-ky-2': { ten: 'Tiếng Anh lớp 1 kỳ 2', duongDan: '/tro-choi/tieng-anh-lop-1-ky-2', man: TiengAnh.MAN, bieuTuong: (ma) => <BtTiengAnh ma={ma} /> },
} satisfies Record<string, Tro>;

export type MaTro = keyof typeof TRO;
export type MucChoi = { tro: MaTro; man: string[] };

const ca = (tro: MaTro): MucChoi => ({ tro, man: TRO[tro].man.map((m) => m.ma) });
const mot = (tro: MaTro, ...man: string[]): MucChoi => ({ tro, man });

/* ── Toán 1 ── */
const TOAN: Record<string, MucChoi[]> = {
  'bai-21-so-co-hai-chu-so': [mot('so-den-100', 'bo-que', 'the-doc')],
  'bai-22-so-sanh-so-co-hai-chu-so': [mot('so-den-100', 'ca-sau', 'toa-tau')],
  'bai-23-bang-cac-so-tu-1-den-100': [mot('so-den-100', 'bang-so', 'ech-nhay')],
  'bai-24-luyen-tap-chung': [ca('so-den-100')],
  'bai-25-dai-hon-ngan-hon': [mot('do-do-dai', 'but-chi')],
  'bai-26-don-vi-do-do-dai': [mot('do-do-dai', 'kep-giay', 'thuoc-sau')],
  'bai-27-thuc-hanh-uoc-luong-va-do-do-dai': [mot('do-do-dai', 'doan-do', 'thuoc-sau')],
  'bai-28-luyen-tap-chung': [ca('do-do-dai')],
  'bai-29-phep-cong-so-co-hai-chu-so-voi-so-co-mot-chu-so': [mot('cong-tru-den-100', 'them-que', 'cot-tinh')],
  'bai-30-phep-cong-so-co-hai-chu-so-voi-so-co-hai-chu-so': [mot('cong-tru-den-100', 'tron-chuc', 'cot-tinh')],
  'bai-31-phep-tru-so-co-hai-chu-so-cho-so-co-mot-chu-so': [mot('cong-tru-den-100', 'hu-keo', 'cot-tinh')],
  'bai-32-phep-tru-so-co-hai-chu-so-cho-so-co-hai-chu-so': [mot('cong-tru-den-100', 'cot-tinh', 'bong-bay')],
  'bai-33-luyen-tap-chung': [ca('cong-tru-den-100')],
  'bai-34-xem-gio-dung-tren-dong-ho': [mot('gio-va-lich', 'dong-ho', 'mot-ngay')],
  'bai-35-cac-ngay-trong-tuan': [mot('gio-va-lich', 'to-lich', 'tau-bay-ngay')],
  'bai-36-thuc-hanh-xem-lich-va-gio': [mot('gio-va-lich', 'lich-thang-5', 'dong-ho')],
  'bai-37-luyen-tap-chung': [ca('gio-va-lich')],
  'bai-38-on-tap-cac-so-va-phep-tinh-trong-pham-vi-10': [mot('on-tap-cuoi-nam-lop-1', 'leo-thap', 'cho-qua', 'xe-buyt')],
  'bai-39-on-tap-cac-so-va-phep-tinh-trong-pham-vi-100': [mot('on-tap-cuoi-nam-lop-1', 'leo-thap'), mot('cong-tru-den-100', 'cot-tinh', 'can-bang'), mot('so-den-100', 'bang-so')],
  'bai-40-luyen-tap-cuoi-nam': [ca('on-tap-cuoi-nam-lop-1')],
};

/* ── Tiếng Việt 1 ── */
const VAN_KHO = [mot('van-kho-doc-hieu-lop-1', 'ghep-van', 'cau-ca', 'nghe-van')];
const DOC_BAI = [mot('van-kho-doc-hieu-lop-1', 'doc-doan', 'be-doc'), mot('viet-cau-ke-chuyen-lop-1', 'hoan-thanh-cau', 'ke-chuyen')];
const ON_CHU_DE = [
  mot('van-kho-doc-hieu-lop-1', 'nghe-viet', 'cong-chinh-ta'),
  mot('viet-cau-ke-chuyen-lop-1', 'dien-am-van', 'xep-cau', 'gio-tu', 'to-chu-hoa'),
];
const TV_BAI_DOC = [
  'toi-la-hoc-sinh-lop-1', 'doi-tai-xau-xi', 'ban-cua-gio', 'giai-thuong-tinh-ban', 'sinh-nhat-cua-voi-con',
  'nu-hon-tren-ban-tay', 'lam-anh', 'ca-nha-di-choi-nui', 'quat-cho-ba-ngu', 'bua-com-gia-dinh', 'ngoi-nha',
  'toi-di-hoc', 'di-hoc', 'hoa-yeu-thuong', 'cay-bang-va-lop-hoc', 'bac-trong-truong', 'gio-ra-choi',
  'rua-tay-truoc-khi-an', 'loi-chao', 'khi-me-vang-nha', 'neu-khong-may-bi-lac', 'den-giao-thong',
  'kien-va-chim-bo-cau', 'cau-chuyen-cua-re', 'cau-hoi-cua-soi', 'chu-be-chan-cuu', 'tieng-vong-cua-nui',
  'loai-chim-cua-bien-ca', 'bay-sac-cau-vong', 'chua-te-rung-xanh', 'cuoc-thi-tai-nang-rung-xanh', 'cay-lieu-deo-dai',
  'tia-nang-di-dau', 'trong-giac-mo-buoi-sang', 'ngay-moi-bat-dau', 'hoi-me', 'nhung-canh-co', 'buoi-trua-he', 'hoa-phuong',
  'cau-be-thong-minh', 'linh-cuu-hoa', 'lon-len-ban-lam-gi', 'ruong-bac-thang-o-sa-pa', 'nho-on', 'du-lich-bien-viet-nam',
];
const TIENG_VIET: Record<string, MucChoi[]> = {
  ...Object.fromEntries(
    ['van-oa-oe', 'van-oan-oan-oat-oat', 'van-oai-ue-uy', 'van-uan-uat', 'van-uyen-uyet', 'on-tap-va-ke-chuyen-15', 'on-tap-va-ke-chuyen-16'].map((s) => [s, VAN_KHO]),
  ),
  ...Object.fromEntries(TV_BAI_DOC.map((s) => [s, DOC_BAI])),
  ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((n) => [`on-tap-chu-de-${n}`, ON_CHU_DE])),
  ...Object.fromEntries([1, 2, 3].map((n) => [`on-tap-danh-gia-bai-tap-${n}`, [ca('van-kho-doc-hieu-lop-1'), ca('viet-cau-ke-chuyen-lop-1')]])),
};

/* ── Tiếng Anh 1 ── (khóa trên web chia theo chủ đề, nên ghép màn theo từ vựng) */
const TIENG_ANH: Record<string, MucChoi[]> = {
  'numbers-6-10': [mot('tieng-anh-lop-1-ky-2', 'u16-windows', 'u9-clocks')],
  'on-tap-chu-de-3-tieng-anh': [mot('tieng-anh-lop-1-ky-2', 'u16-windows', 'u9-clocks')],
  'my-face': [mot('tieng-anh-lop-1-ky-2', 'u15-hand')],
  'my-body': [mot('tieng-anh-lop-1-ky-2', 'u15-hand')],
  'touch-your-nose': [mot('tieng-anh-lop-1-ky-2', 'u15-hand')],
  'on-tap-chu-de-5-tieng-anh': [mot('tieng-anh-lop-1-ky-2', 'u15-hand')],
  'my-toys': [mot('tieng-anh-lop-1-ky-2', 'u14-turtle', 'u11-bus')],
  'my-favourite-toy': [mot('tieng-anh-lop-1-ky-2', 'u14-turtle', 'u11-bus')],
  'my-pets': [mot('tieng-anh-lop-1-ky-2', 'u10-monkey')],
  'more-animals': [mot('tieng-anh-lop-1-ky-2', 'u10-monkey', 'u14-turtle')],
  'on-tap-chu-de-6-tieng-anh': [mot('tieng-anh-lop-1-ky-2', 'u10-monkey', 'u14-turtle', 'u11-bus')],
  fruit: [mot('tieng-anh-lop-1-ky-2', 'u12-lemons')],
  food: [mot('tieng-anh-lop-1-ky-2', 'u13-noodles')],
  'what-do-you-like': [mot('tieng-anh-lop-1-ky-2', 'u13-noodles')],
  'on-tap-chu-de-7-tieng-anh': [mot('tieng-anh-lop-1-ky-2', 'u12-lemons', 'u13-noodles')],
  'my-house': [mot('tieng-anh-lop-1-ky-2', 'u16-windows', 'u9-clocks')],
  'on-tap-cuoi-khoa': [ca('tieng-anh-lop-1-ky-2')],
};

const THEO_KHOA: Record<string, Record<string, MucChoi[]>> = {
  'toan-lop-1': TOAN,
  'tieng-viet-lop-1': TIENG_VIET,
  'tieng-anh-lop-1': TIENG_ANH,
};

export function choiTheoBai(courseSlug: string | undefined, lessonSlug: string): MucChoi[] | null {
  return (courseSlug && THEO_KHOA[courseSlug]?.[lessonSlug]) || null;
}

/** Trang bài tập theo chủ đề: /bai-tap/<khóa>/<chủ đề>. */
const THEO_CHU_DE: Record<string, Record<string, MucChoi[]>> = {
  'toan-lop-1': {
    'cac-so-den-100': [ca('so-den-100')],
    'do-dai-va-do-do-dai': [ca('do-do-dai')],
    'phep-cong-phep-tru-khong-nho-trong-pham-vi-100': [ca('cong-tru-den-100')],
    'thoi-gian-gio-va-lich': [ca('gio-va-lich')],
    'on-tap-cuoi-nam': [ca('on-tap-cuoi-nam-lop-1')],
  },
  'tieng-viet-lop-1': {
    van: VAN_KHO,
    'on-tap-va-danh-gia': [ca('van-kho-doc-hieu-lop-1'), ca('viet-cau-ke-chuyen-lop-1')],
  },
  'tieng-anh-lop-1': {
    'mau-sac-va-so-dem': [mot('tieng-anh-lop-1-ky-2', 'u16-windows', 'u9-clocks')],
    'co-the-va-van-dong': [mot('tieng-anh-lop-1-ky-2', 'u15-hand')],
    'do-choi-va-con-vat': [mot('tieng-anh-lop-1-ky-2', 'u10-monkey', 'u14-turtle', 'u11-bus')],
    'do-an-va-thuc-uong': [mot('tieng-anh-lop-1-ky-2', 'u12-lemons', 'u13-noodles')],
    'the-gioi-quanh-em': [ca('tieng-anh-lop-1-ky-2')],
  },
};

export function choiTheoChuDe(courseSlug: string, topicSlug: string): MucChoi[] | null {
  return THEO_CHU_DE[courseSlug]?.[topicSlug] ?? null;
}
