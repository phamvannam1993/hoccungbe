'use client';

import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import AudioUploadForm from './components/AudioUploadForm';
import AudioList from './components/AudioList';

export function AudioLibraryContent() {
  const [activeTab, setActiveTab] = useState<'list' | 'upload'>('list');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUploadSuccess = () => {
    // Refresh the list
    setRefreshKey(prev => prev + 1);
    setActiveTab('list');
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-600 mb-4">
        <a href="/admin/dashboard" className="hover:text-slate-900 transition-colors">
          Tổng quan
        </a>
        <span className="text-slate-400">/</span>
        <span className="text-slate-900 font-medium">Kho Âm Thanh</span>
      </nav>

      {/* Page Header */}
      <PageHeader title="Kho Âm Thanh" subtitle="Quản lý thư viện âm thanh hệ thống" />

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('list')}
          className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'list'
              ? 'border-[#1ea3cf] text-[#0f6f8f]'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          Danh Sách
        </button>
        <button
          onClick={() => setActiveTab('upload')}
          className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'upload'
              ? 'border-[#1ea3cf] text-[#0f6f8f]'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          Tải Lên
        </button>
      </div>

      {/* Tab Content */}
      <div className="pt-4">
        {activeTab === 'list' ? (
          <div key={refreshKey}>
            <AudioList />
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-slate-200 p-8">
            <AudioUploadForm onSuccess={handleUploadSuccess} />
          </div>
        )}
      </div>
    </div>
  );
}
