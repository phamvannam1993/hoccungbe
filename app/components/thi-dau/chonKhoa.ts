/* Chọn khoá thi đấu theo lớp + môn: slug khoá = `${mon}-lop-${lop}` (15 khoá đang bán). */
export const MON = [
  { id: 'toan', ten: 'Toán' },
  { id: 'tieng-viet', ten: 'Tiếng Việt' },
  { id: 'tieng-anh', ten: 'Tiếng Anh' },
] as const;
export const LOP = [1, 2, 3, 4, 5] as const;

export function tachSlug(slug: string | undefined): { mon: string; lop: number } {
  const m = /^(toan|tieng-viet|tieng-anh)-lop-([1-5])$/.exec(slug ?? '');
  return m ? { mon: m[1], lop: Number(m[2]) } : { mon: 'toan', lop: 1 };
}
export const ghepSlug = (mon: string, lop: number) => `${mon}-lop-${lop}`;
export const tenKhoa = (mon: string, lop: number) => `${MON.find((x) => x.id === mon)?.ten ?? 'Toán'} lớp ${lop}`;
