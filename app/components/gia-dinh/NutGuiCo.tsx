'use client';

import { useState } from 'react';
import { taoLinkGuiCo } from '../../lib/giaDinh';

/**
 * "Gửi cô" 1 chạm: tạo link kết quả ôn bài hôm nay rồi mở bảng chia sẻ của điện thoại (Zalo, Messenger…);
 * máy không có bảng chia sẻ thì chép link. Phụ huynh kể cô nêu tên bé chưa làm bài trên nhóm lớp.
 */
export default function NutGuiCo({ childId, ten }: { childId: number; ten: string }) {
  const [tin, setTin] = useState('');
  const [link, setLink] = useState('');

  const gui = async () => {
    setTin('');
    try {
      const url = await taoLinkGuiCo(childId);
      setLink(url);
      const loi = `Thưa cô, hôm nay ${ten} đã ôn bài ở nhà ạ: ${url}`;
      if (navigator.share) {
        await navigator.share({ title: `${ten} đã ôn bài`, text: loi }).catch(() => undefined);
        return;
      }
      await navigator.clipboard.writeText(loi);
      setTin('Đã chép lời nhắn kèm link — dán vào nhóm lớp nhé.');
    } catch (e) {
      setTin(e instanceof Error ? e.message : 'Chưa tạo được link');
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <button type="button" onClick={() => void gui()} className="min-h-11 rounded-xl bg-sky-700 px-4 py-2.5 font-bold text-white">
        Gửi kết quả hôm nay cho cô
      </button>
      {link && (
        <input readOnly value={link} aria-label="Link kết quả" onFocus={(e) => e.currentTarget.select()} className="min-h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-600" />
      )}
      {tin && (
        <p role="status" className="text-xs text-slate-600">
          {tin}
        </p>
      )}
      <p className="text-xs text-slate-500">Link chỉ hiện tên gọi và kết quả hôm nay, tự hết hạn sau 7 ngày.</p>
    </div>
  );
}
