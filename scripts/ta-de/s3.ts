/* Đưa file lên S3 (cùng bucket / prefix với API) — ký SigV4 như api-hoccungbe/src/common/services/s3-upload.service.ts.
 * Khoá lấy từ .env của API (mặc định ../api-hoccungbe/.env, đổi bằng S3_ENV=...), không in ra màn hình.
 */
import { createHash, createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const ENV = process.env.S3_ENV || path.join(__dirname, '..', '..', '..', 'api-hoccungbe', '.env');

function docEnv(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const dong of readFileSync(ENV, 'utf8').split('\n')) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(dong);
    if (m) out[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2').trim();
  }
  return out;
}

let cauHinh: { bucket: string; region: string; id: string; bimat: string; prefix: string } | null = null;
function cfg() {
  if (cauHinh) return cauHinh;
  const e = docEnv();
  const c = {
    bucket: e.AWS_S3_BUCKET || e.AWS_BUCKET || '',
    region: e.AWS_S3_REGION || e.AWS_REGION || 'ap-southeast-1',
    id: e.AWS_S3_ACCESS_KEY_ID || e.AWS_ACCESS_KEY_ID || '',
    bimat: e.AWS_S3_SECRET_ACCESS_KEY || e.AWS_SECRET_ACCESS_KEY || '',
    prefix: (e.AWS_S3_PREFIX || e.AWS_S3_FOLDER || '').replace(/^\/+|\/+$/g, ''),
  };
  if (!c.bucket || !c.id || !c.bimat) throw new Error(`Thiếu AWS_S3_BUCKET / AWS_S3_ACCESS_KEY_ID / AWS_S3_SECRET_ACCESS_KEY trong ${ENV}`);
  return (cauHinh = c);
}

const sha = (x: string | Buffer) => createHash('sha256').update(x).digest('hex');
const hmac = (k: Buffer | string, x: string) => createHmac('sha256', k).update(x).digest();

/** Ghi `body` vào `<prefix>/<ten>`, trả URL công khai. */
export async function dayLenS3(ten: string, body: Buffer, contentType: string): Promise<string> {
  const c = cfg();
  const key = (c.prefix ? `${c.prefix}/` : '') + ten.replace(/^\/+/, '');
  const host = `${c.bucket}.s3.${c.region}.amazonaws.com`;
  const now = new Date();
  const ngay = now.toISOString().slice(0, 10).replace(/-/g, '');
  const amzDate = now.toISOString().replace(/[:-]/g, '').replace(/\.\d+/, '');
  const bodyHash = sha(body);
  const signed = 'content-type;host;x-amz-content-sha256;x-amz-date';
  const canonical = ['PUT', `/${key}`, '', `content-type:${contentType}\nhost:${host}\nx-amz-content-sha256:${bodyHash}\nx-amz-date:${amzDate}\n`, signed, bodyHash].join('\n');
  const scope = `${ngay}/${c.region}/s3/aws4_request`;
  const toSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha(canonical)].join('\n');
  const kSign = hmac(hmac(hmac(hmac(`AWS4${c.bimat}`, ngay), c.region), 's3'), 'aws4_request');
  const sig = createHmac('sha256', kSign).update(toSign).digest('hex');
  const r = await fetch(`https://${host}/${key}`, {
    method: 'PUT',
    headers: {
      'Content-Type': contentType,
      'x-amz-content-sha256': bodyHash,
      'x-amz-date': amzDate,
      Authorization: `AWS4-HMAC-SHA256 Credential=${c.id}/${scope}, SignedHeaders=${signed}, Signature=${sig}`,
    },
    body: new Uint8Array(body),
  });
  if (!r.ok) throw new Error(`S3 ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return `https://${host}/${key}`;
}
