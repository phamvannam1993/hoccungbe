// Lối vào trò "Số đến 100" từ chỗ bé đang học: trang bài học Bài 21–24 Toán 1 và trang bài tập chủ đề "Các số đến 100".
// Mỗi ô dẫn thẳng vào một màn (/tro-choi/so-den-100?man=…). Component server, không JS.
import Link from 'next/link';
import { MAN, type MaMan } from './data';
import { BieuTuongMan } from './Tranh';

const DUONG_DAN = '/tro-choi/so-den-100';

/** Màn hợp với từng bài (theo slug bài học của khóa toan-lop-1). Bài 24 Luyện tập chung → cả 6 màn. */
const THEO_BAI: Record<string, MaMan[]> = {
  'bai-21-so-co-hai-chu-so': ['bo-que', 'the-doc'],
  'bai-22-so-sanh-so-co-hai-chu-so': ['ca-sau', 'toa-tau'],
  'bai-23-bang-cac-so-tu-1-den-100': ['bang-so', 'ech-nhay'],
  'bai-24-luyen-tap-chung': MAN.map((m) => m.ma),
};

export function manTheoBai(courseSlug: string | undefined, lessonSlug: string): MaMan[] | null {
  return courseSlug === 'toan-lop-1' ? THEO_BAI[lessonSlug] ?? null : null;
}

export default function ChoiSoDen100({ man = MAN.map((m) => m.ma), tieuDe = 'Chơi để luyện: Số đến 100' }: { man?: MaMan[]; tieuDe?: string }) {
  const ds = MAN.filter((m) => man.includes(m.ma));
  return (
    <section className="mx-auto w-full max-w-3xl px-4 pb-6">
      <div className="rounded-3xl border-4 border-sky-200 bg-gradient-to-b from-sky-50 to-amber-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/khao_sat/15_tiger_mascot.webp" alt="" width={44} height={44} className="h-11 w-11 object-contain" />
          <div className="min-w-0 flex-1">
            <h2 className="kid-display text-lg font-black text-sky-900">{tieuDe}</h2>
            <p className="text-sm font-semibold text-slate-600">Mỗi màn 5 câu, Hổ con đọc đề và nhắc cách làm. Học xong bài thì chơi luôn nhé!</p>
          </div>
        </div>
        <ul className={`mt-3 grid gap-3 ${ds.length > 2 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
          {ds.map((m) => (
            <li key={m.ma}>
              <Link
                href={`${DUONG_DAN}?man=${m.ma}`}
                className="flex h-full flex-col items-center gap-1 rounded-2xl border-4 bg-white px-2 pb-3 pt-2 text-center transition hover:-translate-y-0.5"
                style={{ borderColor: m.mau, boxShadow: `0 4px 0 ${m.mau}` }}
              >
                <span className="self-start rounded-full px-2 text-[11px] font-black text-white" style={{ background: m.mau }}>{m.bai}</span>
                <span className="grid h-16 place-items-center"><BieuTuongMan ma={m.ma} /></span>
                <b className="text-base text-slate-900">{m.ten}</b>
                <small className="text-xs font-bold text-slate-500">{m.moTa}</small>
              </Link>
            </li>
          ))}
        </ul>
        {ds.length < MAN.length ? (
          <Link href={DUONG_DAN} className="mt-3 inline-block text-sm font-black text-sky-700 hover:underline">Xem cả 6 màn →</Link>
        ) : null}
      </div>
    </section>
  );
}
