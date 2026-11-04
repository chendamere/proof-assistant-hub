import { searchMids, splitItems } from '../ch23m-mid';
import { just, ensure } from '../ch23m-lab';
import fs from 'fs';
// usage: tsx p23/stage.ts <thm> <file> [--extra=a;b] [--hyp]  ; file lines = stages S0..Sn (S0=A, Sn=B)
const thm = Number(process.argv[2]);
const lines = fs.readFileSync(process.argv[3]!, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
const extra = (process.argv.find((a) => a.startsWith('--extra=')) ?? '--extra=').slice(8).split(';').filter(Boolean);
const max = parseInt((process.argv.find((a) => a.startsWith('--max=')) ?? '--max=3000').slice(6), 10);
const all: string[] = [lines[0]!];
for (let i = 0; i + 1 < lines.length; i++) {
  const A = lines[i]!, B = lines[i + 1]!;
  if (just(thm, A, B)) { all.push(B); continue; }
  const mids = searchMids(thm, A, B, null, { maxExp: max, extra, ms: 60000 });
  if (!mids) { console.log('STAGE FAIL', i, '\n A', A, '\n B', B); process.exit(1); }
  all.push(...mids, B);
}
const mids = all.slice(1, -1);
const key = lines[0] + '=>' + lines[lines.length - 1];
const mp = `engine/scripts/manual23-${thm}.json`;
const cur: Record<string, string[]> = fs.existsSync(mp) ? JSON.parse(fs.readFileSync(mp, 'utf8')) : {};
cur[key] = mids;
fs.writeFileSync(mp, JSON.stringify(cur, null, 1));
for (let i = 0; i + 1 < all.length; i++) if (!just(thm, all[i]!, all[i + 1]!)) console.log('BAD', i);
console.log('OK', mids.length, 'mids saved to', mp);
