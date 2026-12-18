'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('bhh_admin_token');
    if (token) router.replace('/admin/dashboard');
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
      const res = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || 'Đăng nhập thất bại');
      }
      const data = await res.json();
      if (data.user?.role !== 'admin') {
        setError('Bạn không có quyền admin');
        return;
      }
      localStorage.setItem('bhh_admin_token', data.accessToken);
      router.replace('/admin/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-wrap bg-[#f3f7fb] text-slate-900">
      <div className="flex flex-[1_1_480px] flex-col justify-between gap-8 bg-[#0f6f8f] p-8 text-white sm:p-14">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-[#ffc93c] text-[#4a2e00]">
            <BookOpen size={24} strokeWidth={2.4} />
          </span>
          <span className="text-[22px] font-black">Bé Hay Học · Quản trị</span>
        </div>
        <div className="max-w-[440px]">
          <h1 className="text-[32px] font-black leading-[1.15] sm:text-[40px]">Một chỗ quản lý bài học, đơn hàng và phụ huynh.</h1>
          <p className="mt-4 text-[17px] font-semibold leading-relaxed text-[#d4eef8]">Chỉ dành cho tài khoản được cấp quyền quản trị.</p>
        </div>
        <div className="text-sm font-bold text-[#9fd6ea]">behayhoc.com/admin</div>
      </div>

      <div className="grid flex-[1_1_480px] place-items-center p-6 sm:p-10">
        <form onSubmit={handleSubmit} className="flex w-full max-w-[400px] flex-col gap-4 rounded-[20px] border border-slate-200 bg-white p-8">
          <h2 className="text-[26px] font-black">Đăng nhập</h2>

          <label className="flex flex-col gap-1.5 text-sm font-extrabold text-slate-700">
            Email
            <input
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="min-h-[48px] rounded-xl border border-slate-200 bg-white px-3.5 text-base font-semibold text-slate-900 focus:border-[#1ea3cf] focus:outline-none focus:ring-2 focus:ring-[#1ea3cf]/30"
              placeholder="admin@behayhoc.com"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-extrabold text-slate-700">
            Mật khẩu
            <input
              type={show ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="min-h-[48px] rounded-xl border border-slate-200 bg-white px-3.5 text-base font-semibold text-slate-900 focus:border-[#1ea3cf] focus:outline-none focus:ring-2 focus:ring-[#1ea3cf]/30"
            />
          </label>

          <label className="flex min-h-[44px] items-center gap-2 text-sm font-bold text-slate-700">
            <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} className="h-5 w-5 accent-[#1ea3cf]" />
            Hiện mật khẩu
          </label>

          {error && (
            <div role="alert" className="rounded-[10px] bg-[#fef3f2] px-3 py-2.5 text-sm font-bold text-[#b42318]">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="min-h-[52px] rounded-[14px] bg-[#ffc93c] text-base font-black text-[#4a2e00] transition-colors hover:bg-[#ffbf1f] disabled:opacity-60"
          >
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>
      </div>
    </div>
  );
}
