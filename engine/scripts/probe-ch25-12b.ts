import { just, fingerprint, ensure, checkPath } from './ch25-lab';
import { theorems } from '../../src/data/theorems';
import { definitions } from '../../src/data/definitions';
import { axioms } from '../../src/data/axioms';

const all = [...axioms, ...definitions, ...theorems];
for (const r of all) {
  const s = r.leftSide + '=>' + r.rightSide;
  if (/In\(/.test(s) && /Oa|Ins|nPu/.test(s) && /In\(/.test(s)) {
    if (/\\In\s|In\(t|In\(i/.test(s) || /Ins\(/.test(s)) {
      if (r.id.includes('insert') || r.id.includes('assign') || r.id.includes('def') || /In\(t/.test(s)) {
        console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
      }
    }
  }
}

console.log('\n-- search In(t --');
for (const r of all) {
  if (/In\(t/.test(r.leftSide + r.rightSide) || /In\(i/.test(r.leftSide + r.rightSide)) {
    console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
  }
}
