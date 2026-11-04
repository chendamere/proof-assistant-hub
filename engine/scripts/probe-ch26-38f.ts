/**
 * Probe remaining unsolved base hops after brace fix.
 */
import { just, stepsFor, fingerprint } from './ch26-lab';
import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';

function hop(label: string, a: string, b: string) {
  console.log(`${label}: ${just(38, a, b, null) ?? 'FAIL'}`);
}

const steps = stepsFor(38, 'base');

console.log('=== 28->29 nPu transfer one-at-a-time (ops-rel-6) ===');
{
  const L = steps[28]!;
  const R = steps[29]!;
  console.log('L', fingerprint(L));
  console.log('R', fingerprint(R));
  hop('ops6 tiny', ',r_1 \\nPu, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\nPu,');
  const m1 = L.replace('r_1 \\nPu', 'n_1 \\nPu');
  hop('r1 only', L, m1);
  hop('m1->R', m1, R);
  // maybe need adjacency: r1 nPu next to r1 Oc n1
  const mAdj =
    fingerprint(L).replace('Cpo(r_1),r_1 \\nPu,r_1 \\Oc n_1', 'Cpo(r_1),r_1 \\Oc n_1,r_1 \\nPu');
  // try reorder then transfer
  hop(
    'reorder then',
    ',Cpo(r_1), r_1 \\nPu, r_1 \\Oc n_1, n_1 \\On,',
    ',Cpo(r_1), r_1 \\Oc n_1, r_1 \\nPu, n_1 \\On,'
  );
  hop(
    'transfer adj',
    ',Cpo(r_1), r_1 \\Oc n_1, r_1 \\nPu, n_1 \\On,',
    ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\nPu, n_1 \\On,'
  );
}

console.log('\n=== 13->14 nPc path via nPs ===');
hop('202 nPc dual needed', ',r_1 \\nPc r_2, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\nPc r_2,');
hop('ops10 both Oc', ',r_1 \\nPs r_2, r_1 \\Oc n_1, r_2 \\Oc n_2,', ',r_1 \\Oc n_1, r_2 \\Oc n_2, n_1 \\nPs n_2,');
// path: nPc->nPs (197 needs Pu), transfer?, nPs->nPc
hop(
  '197 in context',
  ',r_1 \\Pu, r_2 \\Pu, r_1 \\nPc r_2,',
  ',r_1 \\Pu, r_2 \\Pu, r_1 \\nPs r_2,'
);
// After Oc transfer of nPs on left only - is there a rule?
hop('nPs left Oc', ',r_1 \\nPs r_2, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\nPs r_2,');
hop('Ps left Oc', ',r_1 \\Ps r_2, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\Ps r_2,');
hop('Pc left Oc =202', ',r_1 \\Pc r_2, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\Pc r_2,');

console.log('\n=== 18->19 Pe ===');
{
  const L = steps[18]!;
  console.log('L', fingerprint(L));
  hop('f29 Od', ',r_1 \\nPs r_2, r_1 \\Od m_1, r_2 \\Od m_2,', ',r_1 \\nPs r_2, r_1 \\Od m_1, r_2 \\Od m_2, m_1 \\nPe m_2,');
  hop('f29 Pe positive?', ',r_1 \\nPs r_2, r_1 \\Od m_1, r_2 \\Od m_2,', ',\\sim, m_1 \\nPe m_2,'); // actual right of f29
  // Looking at f29 rightSide: ',\\sim, m_1 \\nPe m_2,'
  hop('id Pe', ',n_1 \\Os, n_2 \\Os,', ',n_1 \\Pe n_2, n_1 \\Os, n_2 \\Os,');
  hop('Rc intro?', ',n_1 \\Pu, n_2 \\Pu, n_1 \\Pe n_2,', ',n_1 \\Pu, n_2 \\Pu, Rc(n_1;n_2), n_1 \\Pe n_2,');
  // search Pe intro rules
  for (const r of [...axioms, ...theorems]) {
    const L = r.leftSide ?? '';
    const R = r.rightSide ?? '';
    if (/\\Pe/.test(R) && !/\\Pe/.test(L) && (L + R).length < 100 && /\\Os|\\Od|\\Oc|Cpo|nPs/.test(L)) {
      console.log(r.id, '\n L', L, '\n R', R);
    }
  }
}

console.log('\n=== 11->12 create Oc shell ===');
{
  const L = steps[11]!;
  const R = steps[12]!;
  console.log('L', fingerprint(L));
  console.log('R', fingerprint(R));
  hop('one side', 
    ',r_1 \\Pu, Cpo(r_1),',
    ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,'
  );
  hop('keep Pu unfold',
    ',r_1 \\Pu, Cpo(r_1),',
    ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,'
  );
  hop('add Oc On Os',
    ',r_1 \\Pu, Cpo(r_1),',
    ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,'
  );
  hop('cpo1', ',Cpo(r_1),', ',r_1 \\Od n_1, Ins(n_1;r_1), n_1 \\Os,');
  // Ins expand?
  for (const r of theorems) {
    if (!/insert-node-function-0|def-Ins|Ins\(t;j\),/.test(r.id) && !(r.leftSide ?? '').trim().startsWith(',Ins(t;j),')) continue;
    if ((r.leftSide + r.rightSide).length < 120) console.log(r.id, '\n L', r.leftSide, '\n R', r.rightSide);
  }
}

console.log('\n=== 46->47 Cpo reverse ===');
{
  const L = steps[46]!;
  const R = steps[47]!;
  console.log('L', fingerprint(L));
  console.log('R', fingerprint(R));
  hop('one Cpo', L.replace('Cpo(r_1)', 'Cpo(r_10)'), L); // wrong dir
  const m1 = fingerprint(L).replace('Cpo(r_1)', 'Cpo(r_10)');
  hop('Cpo r1->r10', L, m1);
  hop('m1->R', m1, R);
  hop('f5 tiny rev', ',r_1 \\Ps r_10, Cpo(r_1),', ',r_1 \\Ps r_10, Cpo(r_10),');
}

console.log('\n=== 23->24 Pu transfer ===');
{
  const L = steps[23]!;
  const R = steps[24]!;
  console.log('L', fingerprint(L));
  console.log('R', fingerprint(R));
  hop('ops5 rev tiny', ',r_1 \\Oc n_1, n_1 \\Pu,', ',r_1 \\Pu, r_1 \\Oc n_1,');
  const m1 = fingerprint(L).replace('n_1 \\Pu', 'r_1 \\Pu');
  hop('n1->r1 only', L, m1);
}
