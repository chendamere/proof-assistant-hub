import { checkPath } from "./ch21-lab";
import fs from 'fs';
const thm = Number(process.argv[2]);
const lines = fs.readFileSync(process.argv[3],'utf8').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
const hyp = process.argv[4] ? { leftSide: process.argv[4], rightSide: process.argv[5]! } : null;
console.log('fail', checkPath(thm, lines, hyp, true));
