'use client';

import { useCallback, useEffect, useState } from 'react';
import { X, CloudUpload } from 'lucide-react';
import { apiFetch, getToken } from '../lib/api';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

interface MediaItem {
  id: number;
  url: string;
  originalName: string;
  folder: string;
  createdAt: string;
}

interface MediaListResponse {
  items: MediaItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface Props {
  value: string;
  folder?: string;
  onChange: (url: string) => void;
}

const LIMIT = 12;

export default function MediaPicker({ value, folder = 'quizzes', onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'upload' | 'library'>('upload');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [dragging, setDragging] = useState(false);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchMedia = useCallback(async (p: number, append = false) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(p), limit: String(LIMIT) });
      const data = await apiFetch<MediaListResponse>(`/media?${params}`);
      setItems((prev) => append ? [...prev, ...data.items] : data.items);
      setHasMore(p < data.totalPages);
      setPage(p);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open && tab === 'library') fetchMedia(1, false);
  }, [open, tab, fetchMedia]);

  const handleUpload = async (file: File) => {
    setUploadError('');
    setUploading(true);
    try {
      const token = getToken();
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', folder);
      const url = `${BASE_URL}/api/media/upload`;
      console.log('[MediaPicker] Uploading to', url, 'file:', file.name, file.size, 'bytes');
      const res = await fetch(url, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: fd,
      });
      const txt = await res.text();
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${txt}`);
      const data: MediaItem = JSON.parse(txt);
      onChange(data.url);
      setOpen(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload thất bại';
      console.error('[MediaPicker] Upload error:', err);
      setUploadError(msg);
    } finally {
      setUploading(false);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) handleUpload(file);
  };

  return (
    <>
      {/* Trigger */}
      {value ? (
        <div className="relative inline-block">
          <button type="button" onClick={() => setOpen(true)} className="block">
            {/* eslint-disable-next-line @next/next/no-img-element -- URL ảnh tùy ý (kể cả host chưa cấu hình) → dùng img thường để không crash */}
            <img
              src={value}
              alt="preview"
              className="rounded-lg border border-slate-200 object-cover w-20 h-20 hover:opacity-80 transition-opacity"
            />
          </button>
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 shadow"
          >
            <X size={10} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => { setOpen(true); setTab('upload'); }}
          className="flex items-center gap-1.5 px-3 py-1.5 border border-dashed border-slate-300 rounded-lg text-xs text-slate-500 hover:border-[#1ea3cf] hover:text-[#0a5670] transition-colors"
        >
          <CloudUpload size={13} />
          Chọn ảnh
        </button>
      )}

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setOpen(false)}>
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col"
            style={{ maxHeight: '80vh' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-800">Chọn ảnh</h2>
              <button type="button" onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-700 transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-slate-200 px-6">
              {(['upload', 'library'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`py-3 px-1 mr-6 text-sm font-medium border-b-2 transition-colors ${
                    tab === t
                      ? 'border-[#1ea3cf] text-[#0f6f8f]'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {t === 'upload' ? 'Tải lên từ máy tính' : 'Thư viện ảnh'}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {tab === 'upload' && (
                <>
                  <label
                    onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={onDrop}
                    className={`flex flex-col items-center justify-center gap-4 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
                      dragging ? 'border-[#1ea3cf] bg-[#eef6fa]' : 'border-slate-300 bg-slate-50 hover:border-[#1ea3cf] hover:bg-[#eef6fa]'
                    }`}
                    style={{ minHeight: 280 }}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      disabled={uploading}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleUpload(f);
                        e.target.value = '';
                      }}
                    />
                    {uploading ? (
                      <div className="flex flex-col items-center gap-3 text-[#1ea3cf]">
                        <div className="w-10 h-10 border-4 border-[#1ea3cf] border-t-transparent rounded-full animate-spin" />
                        <span className="text-sm font-medium">Đang tải lên...</span>
                      </div>
                    ) : (
                      <>
                        <CloudUpload size={48} className="text-slate-400" strokeWidth={1.5} />
                        <span className="text-sm text-slate-500">Bấm để chọn ảnh hoặc kéo thả vào đây</span>
                      </>
                    )}
                  </label>
                  {uploadError && (
                    <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                      {uploadError}
                    </div>
                  )}
                </>
              )}

              {tab === 'library' && (
                <>
                  {loading && items.length === 0 ? (
                    <div className="flex items-center justify-center h-48 text-slate-400 text-sm">Đang tải...</div>
                  ) : items.length === 0 ? (
                    <div className="flex items-center justify-center h-48 text-slate-400 text-sm">Chưa có ảnh nào</div>
                  ) : (
                    <>
                      <div className="grid grid-cols-4 gap-3">
                        {items.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => { onChange(item.url); setOpen(false); }}
                            className="group relative aspect-square rounded-xl border-2 border-transparent hover:border-[#1ea3cf] overflow-hidden bg-slate-100 transition-all"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.url}
                              alt={item.originalName ?? ''}
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                          </button>
                        ))}
                      </div>

                      {hasMore && (
                        <button
                          type="button"
                          disabled={loading}
                          onClick={() => fetchMedia(page + 1, true)}
                          className="mt-4 w-full py-3 rounded-xl border border-slate-200 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-60 transition-colors"
                        >
                          {loading ? 'Đang tải...' : 'Tải thêm'}
                        </button>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </div>

        </div>
      )}
    </>
  );
}
