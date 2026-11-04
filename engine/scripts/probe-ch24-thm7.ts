import { just, fingerprint } from './ch24-lab';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';

const A = ',m \\Op,j \\Ps m,Del(j),';
const B = ',m \\Op,j \\Ps m,m \\On,Del(j),';

// Search library for rules that introduce On near Op
const all = [...axioms, ...definitions, ...theorems];
const hits = all.filter((r) => {
  const L = r.leftSide + ' ' + r.rightSide;
  return /\\Op/.test(L) && /\\On/.test(L);
});
console.log('Op+On rules', hits.length);
for (const r of hits.slice(0, 40)) {
  console.log(r.id);
  console.log('  L', r.leftSide.slice(0, 120));
  console.log('  R', r.rightSide.slice(0, 120));
}

const candidates = [
  ',m \\Op,j \\Ps m,m \\On,m \\Op,Del(j),',
  ',m \\Op,m \\On,j \\Ps m,Del(j),',
  ',j \\Pn m,m \\Op,m \\On,Del(j),',
  ',m \\Op,j \\Ps m,j \\Pn m,m \\On,Del(j),',
  ',m \\Op,j \\Ps m,Del(j),m \\On,',
  // via create?
  ',m \\Op,j \\Ps m,m \\Oc m_0,m_0 \\On,m_0 \\Os,Del(j),',
];
for (const M of candidates) {
  console.log('\nmid', fingerprint(M));
  console.log(' A->M', just(7, A, M));
  console.log(' M->B', just(7, M, B));
  // also from start of proof
  console.log(' start->M', just(7, ',j \\Pn m,m \\Op,Del(j),', M));
}
