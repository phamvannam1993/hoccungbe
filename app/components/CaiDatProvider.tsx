'use client';
// Đưa cờ cài đặt (đọc ở layout gốc phía server) xuống các component client.
import { createContext, useContext } from 'react';
import { BAN_TREN_WEB, GHI_DON_LIEN_HE } from '../lib/banHang';
import type { CaiDat } from '../lib/caiDatKieu';

const Ctx = createContext<CaiDat>({ banTrenWeb: BAN_TREN_WEB, ghiDonLienHe: GHI_DON_LIEN_HE, quangCao: true });

export function CaiDatProvider({ value, children }: { value: CaiDat; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCaiDat() {
  return useContext(Ctx);
}
