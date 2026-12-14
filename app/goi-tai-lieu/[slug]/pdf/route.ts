// Tải bản in làm sẵn của gói tài liệu (ban-in/{gói}.pdf, tạo bằng scripts/tao-ban-in.ts) — chỉ người đã mua.
// File nằm ngoài public/ nên không ai tải thẳng được; kiểm quyền bằng cookie khv_access như trang bản in.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getAccess } from '../../../khoa-hoc-iq/lib/access';
import { getPack, packKey, PHONICS_SIZES } from '../../packs';

export const dynamic = 'force-dynamic';

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pack = getPack(slug);
  if (!pack) return new Response('Không có gói này', { status: 404 });
  if (!(packKey(slug) in (await getAccess()))) return new Response('Bố mẹ cần mua gói trước khi tải bản in.', { status: 403 });

  const co = new URL(req.url).searchParams.get('co');
  const ten = pack.kind === 'phonics' ? `${slug}-${PHONICS_SIZES.find((c) => c === co) ?? PHONICS_SIZES[0]}` : slug;
  let file: Buffer;
  try {
    file = await readFile(path.join(process.cwd(), 'ban-in', `${ten}.pdf`));
  } catch {
    return new Response('Bản in đang được cập nhật, bố mẹ dùng nút In trên trang nhé.', { status: 404 });
  }
  return new Response(new Uint8Array(file), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="behayhoc-${ten}.pdf"`,
      'Content-Length': String(file.length),
      'Cache-Control': 'private, no-store',
    },
  });
}
