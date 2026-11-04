import { searchMids } from '../ch23m-mid';
import fs from 'fs';
const thm = Number(process.argv[2]);
const lines = fs.readFileSync(process.argv[3]!, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
const extra = (process.argv.find((a) => a.startsWith('--extra=')) ?? '--extra=').slice(8).split(';').filter(Boolean);
const max = parseInt((process.argv.find((a) => a.startsWith('--max=')) ?? '--max=3000').slice(6), 10);
const r = searchMids(thm, lines[0]!, lines[1]!, null, { maxExp: max, extra, ms: 90000 });
console.log(r ? r.join('\n') : 'NOT FOUND');
