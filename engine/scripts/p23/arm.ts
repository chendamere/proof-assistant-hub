import { searchMids, joinItems } from '../ch23m-mid';
import { just } from '../ch23m-lab';
import fs from 'fs';
// usage: tsx p23/arm.ts <thm> <file> <template with @@>  [--extra=] [--max=]
// file: 2 lines = arm start, arm end (item lists). prints full expressions path (start..end)
const thm = Number(process.argv[2]);
const lines = fs.readFileSync(process.argv[3]!, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
const tmpl = process.argv[4]!;
const extra = (process.argv.find((a) => a.startsWith('--extra=')) ?? '--extra=').slice(8).split(';').filter(Boolean);
const max = parseInt((process.argv.find((a) => a.startsWith('--max=')) ?? '--max=3000').slice(6), 10);
const wrap = (it: string[]) => tmpl.replace('@@', joinItems(it));
const full = (s: string) => tmpl.replace('@@', s);
const r = searchMids(thm, lines[0]!, lines[1]!, null, { maxExp: max, extra, ms: 60000, wrap });
if (!r) { console.log('NOT FOUND'); process.exit(1); }
const path = [full(lines[0]!), ...r, full(lines[1]!)];
for (let i = 0; i + 1 < path.length; i++) if (!just(thm, path[i]!, path[i + 1]!)) console.log('BAD', i);
console.log(path.join('\n'));
