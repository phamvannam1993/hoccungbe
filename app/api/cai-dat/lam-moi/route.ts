// Admin vừa bật/tắt ở /admin/cai-dat: xoá cache cờ cài đặt để web dùng giá trị mới ngay (không chờ 60 giây).
// Chỉ admin: kiểm bằng chính token gửi kèm — API chỉ trả GET /settings cho admin.
import { revalidateTag } from 'next/cache';

const API = process.env.NEXT_PUBLIC_API_URL || 'https://api.behayhoc.com';

export async function POST(req: Request) {
  const auth = req.headers.get('authorization') ?? '';
  if (!/^Bearer \S{10,4096}$/.test(auth)) return Response.json({ ok: false }, { status: 401 });
  const res = await fetch(`${API}/api/settings`, { headers: { Authorization: auth }, cache: 'no-store' }).catch(() => null);
  if (!res?.ok) return Response.json({ ok: false }, { status: res?.status === 403 ? 403 : 401 });
  revalidateTag('cai-dat', { expire: 0 });
  return Response.json({ ok: true });
}
