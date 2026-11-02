import fs from 'fs';
import { all, pos135, SELF_ID } from './probe-ch16-135-lib';

const prior = all.filter((r) => r.pos < pos135 && r.id !== SELF_ID);
const pat = new RegExp(process.argv[2] ?? 'Ob');
const lines: string[] = [];
for (const r of prior) {
  if (pat.test(r.leftSide) || pat.test(r.rightSide))
    lines.push(`${r.id} :: ${r.leftSide}  <=>  ${r.rightSide}`);
}
fs.writeFileSync(process.argv[3] ?? 'engine/scripts/out/ch16-135-dump.txt', lines.join('\n'));
console.log(lines.length, 'rules');
