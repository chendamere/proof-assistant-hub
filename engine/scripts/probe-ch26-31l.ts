import { just, stepsFor, fingerprint, ensure, checkPath } from './ch26-lab';

const s = stepsFor(31);
for (let i = 0; i < Math.min(7, s.length); i++) console.log(i, fingerprint(s[i]!));
for (let i = 0; i < 6; i++) console.log(`${i}->${i + 1}`, just(31, s[i]!, s[i + 1]!) ?? 'FAIL');

// unfold one at a time
const u = [
  ',r_1 \\nPs r_2,Cpo(r_1),Cpo(r_2),',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,Cpo(r_2),',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,',
].map(ensure);
console.log('\nunfold split');
checkPath(31, u);

// def of Cpo?
import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';
import { definitions as defs } from '../../src/data/definitions';
for (const r of [...axioms, ...defs, ...theorems]) {
  if (/Cpo/.test(r.leftSide + r.rightSide) && /Ins|Od/.test(r.leftSide + r.rightSide)) {
    if (r.id.includes('cpo') || r.id.includes('function-cpo') || /Cpo\(r\)/.test(r.leftSide)) {
      console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
    }
  }
}
