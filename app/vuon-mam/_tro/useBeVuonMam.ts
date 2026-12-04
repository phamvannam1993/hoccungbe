'use client';

// Bé đang chọn + lớp mẫu giáo của bé cho Vườn Mầm.
// Thứ tự: lớp trong hồ sơ (mam/choi/la) → lớp bố mẹ chọn tay ở Vườn Mầm → gợi ý theo ngày sinh → chưa có (hiện màn chọn lớp).

import { useCallback, useEffect, useState } from 'react';
import { getCurrentChildId, listChildren, updateChild, type Child } from '../../lib/childData';
import { laLopMN, lopTheoNgaySinh, type LopMN } from '../../lib/vuonMam';
import { datLopChon, docTienDo, TIEN_DO_EVENT, type TienDo } from '../../lib/vuonMamTienDo';

export function useBeVuonMam() {
  const [child, setChild] = useState<Child | null>(null);
  const [childId, setChildId] = useState(0);
  const [tienDo, setTienDo] = useState<TienDo | null>(null);
  const [sanSang, setSanSang] = useState(false);

  useEffect(() => {
    let huy = false;
    const id = getCurrentChildId();
    // Đọc localStorage xong mới đặt state (qua callback, không đặt đồng bộ trong thân effect).
    queueMicrotask(() => {
      if (huy) return;
      setChildId(id);
      setTienDo(docTienDo(id));
    });
    listChildren()
      .then((ds) => {
        if (!huy) setChild(ds.find((c) => c.id === id) ?? null);
      })
      .catch(() => undefined)
      .finally(() => !huy && setSanSang(true));
    const lamMoi = () => setTienDo(docTienDo(id));
    window.addEventListener(TIEN_DO_EVENT, lamMoi);
    return () => {
      huy = true;
      window.removeEventListener(TIEN_DO_EVENT, lamMoi);
    };
  }, []);

  const lop: LopMN | null = laLopMN(child?.currentLevel)
    ? child!.currentLevel as LopMN
    : laLopMN(tienDo?.lop)
      ? (tienDo!.lop as LopMN)
      : lopTheoNgaySinh(child?.birthDate);

  // Hồ sơ đang là lớp mẫu giáo hoặc chưa có lớp → lưu luôn vào hồ sơ bé. Bé đang ghi lớp 1–5 → chỉ nhớ trên máy cho Vườn Mầm,
  // không ghi đè lớp của bé (bé lớp 1 vào chơi Vườn Mầm vẫn giữ gợi ý bài lớp 1).
  const chonLop = useCallback(
    (l: LopMN) => {
      datLopChon(childId, l);
      if (child && (!child.currentLevel || laLopMN(child.currentLevel)))
        updateChild(child.id, { currentLevel: l })
          .then(() => setChild({ ...child, currentLevel: l }))
          .catch(() => undefined);
    },
    [childId, child],
  );

  return { child, childId, lop, tienDo, sanSang, chonLop };
}
