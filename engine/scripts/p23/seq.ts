import { just } from '../ch23m-lab';
import fs from 'fs';
// usage: tsx p23/seq.ts <thm> <file>  ; file = lines of exprs, blank-line separated? just lines
const thm = Number(process.argv[2]);
const lines = fs.readFileSync(process.argv[3]!, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
for (let i = 0; i + 1 < lines.length; i++) console.log(i, '->', i + 1, just(thm, lines[i]!, lines[i + 1]!) ?? 'FAIL');
