import { just, ensure, checkPath, fingerprint } from './ch26-lab';

console.log(
  'thm0 insert nPs?',
  just(31, ',m_1 \\nPs r_2,Ins(m_1;r_1),', ',Ins(m_1;r_1),') ?? 'FAIL'
);
console.log(
  'from Od',
  just(31, ',r_1 \\Od m_1,r_1 \\nPs r_2,', ',r_1 \\Od m_1,m_1 \\nPs r_2,r_1 \\nPs r_2,') ?? 'FAIL'
);
console.log(
  'insert axiom nPs',
  just(31, ',Ins(m_1;r_1),r_1 \\nPs r_2,', ',Ins(m_1;r_1),m_1 \\nPs r_2,r_1 \\nPs r_2,') ?? 'FAIL'
);

// Search
import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';
for (const r of [...axioms, ...theorems]) {
  const s = r.leftSide + '=>' + r.rightSide;
  if (/\\Od/.test(s) && /\\nPs/.test(s) && /m.*r|r.*m/.test(s)) {
    if ((r.id.includes('assign') || r.id.includes('insert') || r.id.includes('identical') || r.id.includes('cpo')) && /nPs/.test(s)) {
      console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
    }
  }
}

console.log(
  'bare add m nPs from Od nPs',
  just(31, ',r_1 \\Od m_1,r_1 \\nPs r_2,', ',r_1 \\Od m_1,m_1 \\nPs r_2,') ?? 'FAIL'
);
console.log(
  'copy-identical style',
  just(31, ',r_1 \\Od m_1,', ',r_1 \\Od m_1,r_1 \\Ps m_1,') ?? 'FAIL'
);
