// Token để hỏi /api/admin/de-sach: đăng nhập trang admin (bhh_admin_token) hoặc đăng nhập web thường bằng tài khoản admin (bhh_token).
// Máy chủ tự kiểm quyền admin với backend, token người dùng thường sẽ bị từ chối (403).
export function tokenAdmin(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem('bhh_admin_token') || localStorage.getItem('bhh_token');
  } catch {
    return null;
  }
}

export async function goiDeSach<T>(q: string): Promise<T | null> {
  const tk = tokenAdmin();
  if (!tk) return null;
  const r = await fetch(`/api/admin/de-sach${q}`, { headers: { Authorization: `Bearer ${tk}` }, cache: 'no-store' });
  return r.ok ? ((await r.json()) as T) : null;
}
