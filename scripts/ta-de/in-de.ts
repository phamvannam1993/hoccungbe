// In một đề Tiếng Anh dạng chữ kèm đáp án để soát: npx tsx scripts/ta-de/in-de.ts <slug>
/* eslint-disable @typescript-eslint/no-explicit-any */
import { DE_THO, bienDich } from './tat-ca';
const [slug] = process.argv.slice(2);
const p = DE_THO.flatMap((x) => bienDich(x.de)).find((d) => d.slug === slug)!;
const bl = p.blanks;
const tpl = (t: any) => (Array.isArray(t) ? t.map((s: any) => (typeof s === 'string' ? s : `【${(bl[s.b]?.ans ?? []).join(' | ')}${bl[s.b]?.opts ? ' ⟨' + bl[s.b].opts!.join('/') + '⟩' : ''}】`)).join('') : String(t ?? ''));
const it = (i: any) => i.text ?? (i.img ? `🖼${i.img.split('/').pop().replace('.webp', '')}` : i.emoji ?? '');
const blk = (b: any, ind = '  '): void => {
  switch (b.t) {
    case 'nghe': console.log(ind + '🔊 ' + b.loi.join(' ⏐ ')); break;
    case 'text': console.log(ind + tpl(b.tpl ?? b.text ?? b.s)); break;
    case 'lines': console.log(ind + '▭ ' + b.items.map(tpl).join(' ⏐ ')); break;
    case 'cards': console.log(ind + 'TRANH: ' + b.items.map((i: any) => it(i) + (tpl(i.word) ? `(${tpl(i.word)})` : '')).join('  ')); break;
    case 'mc': console.log(ind + (b.q ? tpl(b.q) + '  ' : '') + b.opts.map((o: any, i: number) => (String(i) === bl[b.b].ans[0] ? '✔' : '') + 'ABCDEFG'[i] + '.' + tpl(o)).join('  ')); break;
    case 'match': console.log(ind + 'NỐI: ' + b.top.map(it).join(' ; ') + '  ⇄  ' + b.bottom.map(it).join(' ; ') + '  ĐÁP: ' + b.b.map((x: string) => bl[x].ans.join('|')).join(',')); break;
    case 'row': b.cols.forEach((c: any[]) => c.forEach((x) => blk(x, ind + '  '))); break;
    case 'img': console.log(ind + '🖼' + b.src); break;
    default: console.log(ind + JSON.stringify(b).slice(0, 300));
  }
};
console.log(p.head?.join(' / '));
for (const bai of p.bai) { console.log('■ ' + bai.title); bai.blocks.forEach((b) => blk(b)); }
