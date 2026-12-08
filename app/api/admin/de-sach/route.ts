// 20 đề sách cuối kì 1 – Tiếng Việt 1, CHỈ ADMIN (xem lib/de-sach/index.ts).
// GET /api/admin/de-sach            → danh sách { n, title }
// GET /api/admin/de-sach?n=3&seed=7 → tờ đề số 3 đã xáo + biên dịch (tranh nhúng data: URI)
// Kiểm quyền: hỏi backend một route chỉ admin mới gọi được (UsersController có JWT + AdminGuard).
// 401/403 → từ chối; 200/404 (không có email dò) → là admin.
import { compile } from '@/app/thi-lop-1/kieu';
import { DE_SACH, deSach } from '@/lib/de-sach';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const HEAD = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };

const quyen = new Map<string, number>(); // token → hết hạn (nhớ 5 phút cho đỡ hỏi backend mỗi lần xáo)

async function laAdmin(req: Request): Promise<boolean> {
  const m = /^Bearer\s+(\S+)$/.exec(req.headers.get('authorization') ?? '');
  if (!m) return false;
  const token = m[1];
  if ((quyen.get(token) ?? 0) > Date.now()) return true;
  try {
    const r = await fetch(`${API_URL}/api/users/email/${encodeURIComponent('kiem-quyen-de-sach@invalid.local')}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    const ok = r.status === 200 || r.status === 404;
    if (ok) quyen.set(token, Date.now() + 5 * 60 * 1000);
    return ok;
  } catch {
    return false;
  }
}

export async function GET(req: Request) {
  if (!(await laAdmin(req))) return Response.json({ error: 'Chỉ tài khoản admin' }, { status: 403, headers: HEAD });
  const url = new URL(req.url);
  const n = Number(url.searchParams.get('n'));
  if (!n) return Response.json(DE_SACH.map((d, i) => ({ n: i + 1, title: d.head.join(' – ') })), { headers: HEAD });
  const seed = Number(url.searchParams.get('seed')) || Date.now() % 1e9;
  const raw = deSach(n, seed);
  if (!raw) return Response.json({ error: 'Không có đề' }, { status: 404, headers: HEAD });
  return Response.json({ seed, phieu: compile(raw) }, { headers: HEAD });
}
