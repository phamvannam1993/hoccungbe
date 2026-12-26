/* eslint-disable @next/next/no-img-element -- ảnh câu hỏi trên S3, giữ nguyên kích thước gốc */
// Danh sách câu hỏi của đề, render sẵn ở server: người xem (và Google) đọc được nội dung đề ngay cả trước khi
// phần làm bài tương tác (ExamPage, chạy ở trình duyệt) tải xong. Không hiện đáp án — đáp án và lời giải chỉ có sau khi nộp bài.

export interface CauXemTruoc {
  id: number;
  questionText: string;
  questionImageUrl?: string | null;
  questionType: string;
  optionsJson?: unknown;
  sortOrder?: number;
}

/** Lấy chữ hiển thị của các lựa chọn từ optionsJson (mảng chuỗi, mảng {key,text}, hoặc object). */
function luaChon(opts: unknown): { key: string; text: string; anh?: string }[] {
  const arr = Array.isArray(opts) ? opts : opts && typeof opts === 'object' && Array.isArray((opts as { options?: unknown }).options)
    ? (opts as { options: unknown[] }).options
    : [];
  return arr
    .map((o, i) => {
      const key = String.fromCharCode(65 + i);
      if (typeof o === 'string' || typeof o === 'number') return { key, text: String(o) };
      if (o && typeof o === 'object') {
        const r = o as Record<string, unknown>;
        const text = [r.text, r.label, r.value, r.content].find((v) => typeof v === 'string' && v.trim()) as string | undefined;
        const anh = [r.imageUrl, r.image].find((v) => typeof v === 'string' && /^https?:\/\//.test(v)) as string | undefined;
        return { key: typeof r.key === 'string' && r.key.length <= 2 ? r.key : key, text: text ?? '', anh };
      }
      return { key, text: '' };
    })
    .filter((o) => o.text || o.anh);
}

const lamSach = (s: string) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

export default function DeXemTruoc({ title, questions }: { title: string; questions: CauXemTruoc[] }) {
  const ds = [...questions].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)).filter((q) => q.questionText?.trim() || q.questionImageUrl);
  if (!ds.length) return null;
  return (
    <section className="mx-auto mt-8 w-full max-w-3xl px-4" aria-labelledby="noi-dung-de">
      <h2 id="noi-dung-de" className="text-xl font-black text-slate-900">
        Nội dung đề: {ds.length} câu
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Xem trước toàn bộ câu hỏi của {title}. Bé làm bài ở khung phía trên; đáp án và lời giải hiện sau khi nộp bài.
      </p>
      <ol className="mt-4 space-y-4">
        {ds.map((q, i) => {
          const opts = luaChon(q.optionsJson);
          return (
            <li key={q.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[15px] font-semibold leading-7 text-slate-800">
                <span className="mr-1 text-sky-700">Câu {i + 1}.</span>
                {lamSach(q.questionText || '')}
              </p>
              {q.questionImageUrl ? (
                <img
                  src={q.questionImageUrl}
                  alt={`Hình minh hoạ câu ${i + 1}: ${lamSach(q.questionText || '').slice(0, 80)}`}
                  loading="lazy"
                  className="mt-2 max-h-48 w-auto rounded-lg"
                />
              ) : null}
              {opts.length ? (
                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {opts.map((o) => (
                    <li key={o.key} className="flex items-center gap-2 text-[15px] text-slate-700">
                      <span className="font-bold text-slate-500">{o.key}.</span>
                      {o.anh ? <img src={o.anh} alt={o.text || `Lựa chọn ${o.key}`} loading="lazy" className="h-12 w-auto rounded" /> : null}
                      {o.text ? <span>{lamSach(o.text)}</span> : null}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
