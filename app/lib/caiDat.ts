// Cờ bán hàng / quảng cáo admin bật tắt ở /admin/cai-dat (API GET /settings/public).
// Đọc phía server. Layout gốc gọi hàm này nên chu kỳ cache ở đây thành chu kỳ làm mới của MỌI trang tĩnh:
// để 1 ngày như các trang đang có; admin bật/tắt thì /api/cai-dat/lam-moi xoá cache theo tag ngay. API lỗi thì dùng mặc định từ biến môi trường (banHang.ts) — web vẫn chạy như cũ.
import { BAN_TREN_WEB, GHI_DON_LIEN_HE } from './banHang';
import type { CaiDat } from './caiDatKieu';

export type { CaiDat } from './caiDatKieu';

const API = process.env.NEXT_PUBLIC_API_URL || 'https://api.behayhoc.com';

export const CAI_DAT_MAC_DINH: CaiDat = { banTrenWeb: BAN_TREN_WEB, ghiDonLienHe: GHI_DON_LIEN_HE, quangCao: true };

export async function layCaiDat(): Promise<CaiDat> {
  try {
    const res = await fetch(`${API}/api/settings/public`, {
      next: { revalidate: 86400, tags: ['cai-dat'] },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return CAI_DAT_MAC_DINH;
    const d = (await res.json()) as Partial<CaiDat>;
    return {
      banTrenWeb: typeof d.banTrenWeb === 'boolean' ? d.banTrenWeb : CAI_DAT_MAC_DINH.banTrenWeb,
      ghiDonLienHe: typeof d.ghiDonLienHe === 'boolean' ? d.ghiDonLienHe : CAI_DAT_MAC_DINH.ghiDonLienHe,
      quangCao: typeof d.quangCao === 'boolean' ? d.quangCao : CAI_DAT_MAC_DINH.quangCao,
    };
  } catch {
    return CAI_DAT_MAC_DINH;
  }
}
