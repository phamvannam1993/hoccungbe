'use server';

import { revalidatePath } from 'next/cache';

/** Gọi sau khi đổi ảnh cũ / ảnh vẽ để trang từ vựng (cache 1 ngày) lấy ngay ảnh mới. */
export async function lamMoiTrangTuVung() {
  revalidatePath('/tu-vung-tieng-anh', 'layout');
}
