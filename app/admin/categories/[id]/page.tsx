'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';
import { apiFetch } from '../../lib/api';

interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  sortOrder: number;
  isActive: boolean;
}

export default function CategoryFormPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const isNew = id === 'new';

  const [form, setForm] = useState<Category>({
    id: 0,
    name: '',
    slug: '',
    description: '',
    sortOrder: 999,
    isActive: true,
  });
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isNew) return;
    apiFetch<Category>(`/categories/${id}`)
      .then(setForm)
      .catch(() => toast.error('Lỗi tải dữ liệu'))
      .finally(() => setLoading(false));
  }, [id, isNew]);

  const generateSlug = (text: string): string => {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '') // Remove diacritics
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setForm(prev => {
      const updated = {
        ...prev,
        [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
      };
      // Auto-generate slug from name
      if (name === 'name') {
        updated.slug = generateSlug(value);
      }
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.slug) {
      toast.error('Vui lòng nhập tên và slug');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: form.name,
        slug: form.slug,
        description: form.description,
        sortOrder: form.sortOrder,
        isActive: form.isActive,
      };

      if (isNew) {
        await apiFetch('/categories', { method: 'POST', body: JSON.stringify(payload) });
        toast.success('Đã thêm danh mục');
      } else {
        await apiFetch(`/categories/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
        toast.success('Đã lưu');
      }
      router.push('/admin/categories');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Lỗi lưu');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Đang tải...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => router.back()} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[28px] font-black text-slate-900 leading-tight">{isNew ? 'Thêm Danh Mục' : `Sửa: ${form.name}`}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-white rounded-xl border p-5 space-y-4">
          <h2 className="font-semibold text-slate-700">Thông Tin Cơ Bản</h2>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Tên Danh Mục *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1ea3cf]/40 outline-none"
              placeholder="Toán học"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Mô Tả</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1ea3cf]/40 outline-none resize-none"
              placeholder="Mô tả danh mục..."
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Slug (tự sinh, có thể sửa)</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">/tai-lieu/</span>
              <input
                type="text"
                name="slug"
                value={form.slug}
                onChange={handleChange}
                className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1ea3cf]/40 outline-none font-mono text-sm"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border p-5 space-y-4">
          <h2 className="font-semibold text-slate-700">Cài Đặt</h2>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={handleChange}
              id="isActive"
              className="w-4 h-4"
            />
            <label htmlFor="isActive" className="text-sm font-medium text-slate-700">
              Hoạt động
            </label>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Thứ Tự Sắp Xếp</label>
            <input
              type="number"
              name="sortOrder"
              value={form.sortOrder}
              onChange={handleChange}
              min="0"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1ea3cf]/40 outline-none"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#1ea3cf] text-white rounded-lg hover:bg-[#0f6f8f] disabled:opacity-50"
          >
            <Save size={18} /> {saving ? 'Đang lưu...' : 'Lưu'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 border rounded-lg text-slate-700 hover:bg-slate-50"
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}
