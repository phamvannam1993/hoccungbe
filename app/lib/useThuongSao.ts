'use client';

import { useEffect, useRef } from 'react';
import { getCurrentChildId } from './childData';
import { thuongSao, type NguonSao } from './stars';

/** Sao cho mỗi ván trò chơi chơi xong (trần ngày của nguồn 'tro-choi' chặn cày). */
export const SAO_MOT_VAN = 5;

/**
 * Cộng sao MỘT lần mỗi khi `xong` chuyển sang true (hết ván). Chơi ván mới (`xong` về false)
 * thì lần xong sau lại được cộng, cho tới khi chạm trần ngày.
 * Dùng trong trò chơi: `useThuongSao(gameOver)` — tên trò lấy từ tiêu đề trang.
 */
export function useThuongSao(xong: boolean, lyDo?: string, soSao = SAO_MOT_VAN, nguon: NguonSao = 'tro-choi') {
  const daThuong = useRef(false);
  useEffect(() => {
    if (!xong) {
      daThuong.current = false;
      return;
    }
    if (daThuong.current) return;
    daThuong.current = true;
    thuongSao(getCurrentChildId(), nguon, soSao, { lyDo: lyDo ?? tenTroTuTieuDe() });
  }, [xong, lyDo, soSao, nguon]);
}

/** "Game Đếm Chim – luyện đếm số cho bé | Bé Hay Học" → "Đếm Chim". */
export function tenTroTuTieuDe(t = typeof document === 'undefined' ? '' : document.title): string {
  const m = t.match(/^Game (.+?) [–-] /);
  return m ? m[1] : 'trò chơi';
}
