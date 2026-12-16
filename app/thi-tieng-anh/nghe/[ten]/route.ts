// /thi-tieng-anh/nghe/<slug đề>-<k>.mp3 → chuyển tiếp sang file nghe trên S3.
// Mã QR trên bản in trỏ vào đường ngắn này (QR thưa, dễ quét; bản PDF đã in trước khi chuyển file lên S3 vẫn nghe được).
import KHO_NGHE from '../../../thi-lop-1/kho-tieng-anh/nghe.json';

const KHO = KHO_NGHE as Record<string, { url: string }>;

export async function GET(_req: Request, ctx: { params: Promise<{ ten: string }> }) {
  const { ten } = await ctx.params;
  const url = KHO[ten.replace(/\.mp3$/i, '')]?.url;
  if (!url) return new Response('Không có file nghe này.', { status: 404 });
  return new Response(null, { status: 307, headers: { Location: url, 'Cache-Control': 'public, max-age=3600' } });
}
