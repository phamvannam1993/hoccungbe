// Bản in các gói đề /thi-lop-1…5 (đề giữa kì, học kì, phiếu ôn tập): bìa, mỗi tờ một trang A4 (vẽ bằng PhieuThi như
// trang làm bài /thi-lop-1), phần đáp án ở cuối. Chưa mua: chỉ tờ đầu, không có đáp án.

import { TO_THEO_GOI } from '../../thi-lop-1/de';
import { TO_THEO_GOI_L2 } from '../../thi-lop-2/de';
import { TO_THEO_GOI_L3 } from '../../thi-lop-3/de';
import { TO_THEO_GOI_L4 } from '../../thi-lop-4/de';
import { TO_THEO_GOI_L5 } from '../../thi-lop-5/de';
import type { Pack } from '../packs';
import PhieuThi from '../../thi-lop-1/PhieuThi';
import { CONTACT, OWNER } from '../../lib/contact';
import { GIOI_THIEU, NAM_HOC } from '../gioiThieu';

export default function ThiLop1Book({ pack, unlocked, locked }: { pack: Pack; unlocked: boolean; locked: React.ReactNode }) {
  const tatCa = TO_THEO_GOI[pack.slug] ?? TO_THEO_GOI_L2[pack.slug] ?? TO_THEO_GOI_L3[pack.slug] ?? TO_THEO_GOI_L4[pack.slug] ?? TO_THEO_GOI_L5[pack.slug] ?? [];
  const to = unlocked ? tatCa : tatCa.slice(0, 1);
  const dem = (mon: string) => tatCa.filter((p) => p.mon === mon).length;
  return (
    <div className="ps mx-auto max-w-[860px] space-y-6 px-2 pt-6 print:max-w-none print:space-y-0 print:p-0">
      {/* Mỗi tờ đề vừa một trang A4: chữ nhỏ lại khi in, bỏ khung/bóng của bản xem trên màn */}
      <style>{`@media print {
        html, body { min-width: 0 !important; overflow: visible !important; }
        .ps { width: 180mm !important; max-width: 180mm !important; margin: 0 auto !important; padding: 0 !important; }
        .tl1-to { break-before: page; width: 180mm !important; max-width: 180mm !important; overflow: hidden; }
        .tl1-to > div { width: 100% !important; max-width: 100% !important; box-sizing: border-box; }
        .tl1-to > div { font-size: 12.5px !important; padding: 0 !important; box-shadow: none !important; border-radius: 0 !important; }
        .tl1-to img { max-height: 5.5rem !important; }
        /* Phiếu ôn tập, phiếu chính tả dày hơn một trang → thu nhỏ cả tờ cho vừa A4 */
        .tl1-to[data-kieu="on-tap"] > div { zoom: 0.78; }
        .tl1-to[data-kieu="ct"] > div { zoom: 0.72; }
        .tl1-to[data-kieu="ct"] img { max-height: 4rem !important; }
        .tl1-to[data-kieu="tv-phieu"] > div { zoom: 0.8; }
        .tl1-to[data-kieu="tv-hk1"] > div { zoom: 0.82; }
        .tl1-to[data-kieu="tv-phieu"] img { max-height: 4.5rem !important; }
        /* Đề cuối HK1 Toán lớp 1 dài hơn một trang chút → co cho mỗi đề đúng 1 trang */
        .tl1-to[data-co="de-l1"] > div { zoom: 0.84; }
        /* Đáp án + lời giải lớp 4–5 có tờ tràn vài dòng sang trang thứ 3 → co nhẹ cho vừa 2 trang */
        .tl1-to[data-co="da-l45"] > div { zoom: 0.92; }
      }`}</style>
      <BiaGioiThieu pack={pack} dem={dem} />

      {!unlocked ? <div className="no-print">{locked}</div> : null}

      {to.map((p) => (
        <section key={p.slug} className="tl1-to" data-kieu={p.kieu} data-co={coIn(p.slug, 'in')}>
          <PhieuThi phieu={p} mode="in" />
        </section>
      ))}

      {unlocked ? (
        <>
          <section className="tl1-to keep rounded-2xl bg-white p-10 text-center shadow print:rounded-none print:shadow-none">
            <h2 className="text-3xl font-black text-emerald-700">ĐÁP ÁN</h2>
            <p className="mt-2 text-slate-600">Ô có nhiều đáp án đúng (vd. “8 &gt; …”) ghi một đáp án mẫu; câu viết phép tính theo tranh ghi một phép tính mẫu.</p>
          </section>
          {tatCa.map((p) => (
            <section key={`da-${p.slug}`} className="tl1-to" data-kieu={p.kieu} data-co={coIn(p.slug, 'dap-an')}>
              <PhieuThi phieu={p} mode="dap-an" />
            </section>
          ))}
        </>
      ) : null}
    </div>
  );
}

/** Tờ cần co thêm khi in để không tràn vài dòng sang trang mới (đo bằng bản in A4). */
const coIn = (slug: string, mode: 'in' | 'dap-an') =>
  mode === 'in' && slug.startsWith('toan-hoc-ki-1-') ? 'de-l1' : mode === 'dap-an' && /^toan-lop-[45]-hoc-ki-1-/.test(slug) ? 'da-l45' : undefined;

const XANH = '#0f6f8f';

/**
 * Trang giới thiệu đầu bản in (kiểu bìa tài liệu ôn thi): tên bộ, giới thiệu, bảng nội dung kiến thức,
 * hướng dẫn cho phụ huynh, khung Bé Hay Học. Gói chưa có mục trong gioiThieu.ts → dựng từ subtitle + bullets.
 */
function BiaGioiThieu({ pack, dem }: { pack: Pack; dem: (mon: string) => number }) {
  const g = GIOI_THIEU[pack.slug];
  const lop = pack.grade ?? 1;
  const mon = [dem('toan') && 'Toán', dem('tieng-viet') && 'Tiếng Việt', dem('tieng-anh') && 'Tiếng Anh'].filter(Boolean).join(' – ');
  const kienThuc = g?.kienThuc ?? pack.bullets.slice(0, -1).map((b, i) => ({ nhom: `Phần ${i + 1}`, noiDung: b }));
  const huongDan = g?.huongDan ?? [
    'Cho con làm mỗi tờ trong thời gian ghi trên đề, trình bày bài làm ngay trên tờ in.',
    'Chấm theo đáp án ở cuối bộ, ghi lại các lỗi sai rồi cho con làm lại đúng dạng đó ở tờ tiếp theo.',
    `Muốn con làm trên máy và được chấm điểm ngay: mở behayhoc.com/thi-lop-${lop}.`,
  ];
  const tieuDe = (s: string) => (
    <h2 className="mb-2 mt-5 text-[1.05em] font-bold" style={{ color: XANH, fontFamily: 'inherit' }}>
      {s}
    </h2>
  );
  return (
    <section
      className="page keep rounded-2xl bg-white px-8 py-6 text-[15px] leading-relaxed text-slate-900 shadow print:rounded-none print:px-0 print:py-0 print:shadow-none"
      style={{ fontFamily: '"Times New Roman", Times, serif' }}>
      <div className="flex justify-between border-b border-slate-400 pb-1 text-[0.85em]">
        <span className="font-bold tracking-wide" style={{ color: XANH }}>BÉ HAY HỌC – HỌC VUI MỖI NGÀY</span>
        <span className="italic text-slate-600">{pack.title}</span>
      </div>

      <div className="mt-10 text-center">
        <p className="text-[1.6em] font-bold uppercase leading-snug">{g?.ten ?? pack.title}</p>
        <p className="mt-1 text-[1.25em] font-bold uppercase">{g?.phu ?? `${mon} · Lớp ${lop}`}</p>
        <p className="mt-1 italic">Năm học {NAM_HOC}</p>
        <p className="mt-1 font-bold italic" style={{ color: XANH }}>Có đáp án và lời giải</p>
      </div>

      {tieuDe('Giới thiệu bộ tài liệu')}
      <p className="text-justify">{g?.moTa ?? `${pack.subtitle}. Bộ tài liệu do Bé Hay Học biên soạn, trình bày như đề kiểm tra thật để con quen cách làm bài; phần cuối có đáp án để bố mẹ chấm.`}</p>

      {tieuDe(g ? 'Nội dung kiến thức học kì I' : 'Nội dung bộ tài liệu')}
      <table className="w-full border-collapse text-[0.95em]">
        <tbody>
          {kienThuc.map((k) => (
            <tr key={k.nhom}>
              <td className="w-[24%] border border-slate-400 px-2 py-1 align-top font-bold">{k.nhom}</td>
              <td className="border border-slate-400 px-2 py-1 text-justify">{k.noiDung}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {tieuDe('Thành phần bộ tài liệu')}
      <p>
        {[dem('toan') && `Toán: ${dem('toan')} tờ`, dem('tieng-viet') && `Tiếng Việt: ${dem('tieng-viet')} tờ`, dem('tieng-anh') && `Tiếng Anh: ${dem('tieng-anh')} tờ (bài nghe: quét mã QR trên tờ đề)`]
          .filter(Boolean)
          .join(' · ')}
        {' · '}Đáp án ở cuối bộ.
      </p>

      {tieuDe('Hướng dẫn sử dụng cho phụ huynh')}
      <ul className="list-disc space-y-0.5 pl-6">
        {huongDan.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <div className="mt-6 rounded-md border-2 px-4 py-3" style={{ borderColor: XANH }}>
        <p className="font-bold" style={{ color: XANH }}>BÉ HAY HỌC – behayhoc.com</p>
        <p>Nền tảng học tập cho bé 3 – 10 tuổi: học chữ, Toán, Tiếng Anh và tư duy qua bài học ngắn, trò chơi và đề thi thử có chấm điểm.</p>
        <p className="mt-1">
          Làm đề trực tuyến: behayhoc.com/thi-lop-{lop} &nbsp;|&nbsp; Zalo: {CONTACT.zaloDisplay} &nbsp;|&nbsp; Email: {OWNER.email}
        </p>
      </div>
    </section>
  );
}
