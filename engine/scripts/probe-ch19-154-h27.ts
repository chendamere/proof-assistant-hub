import { just, ensure, fingerprint, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const s = stepsFor(154, 'flat');
// After hop23 mids, indices shifted — find the Pne j → Pne j0 hop
let idx = -1;
for (let i = 0; i < s.length - 1; i++) {
  const L = fingerprint(s[i]!);
  const R = fingerprint(s[i + 1]!);
  if (L.includes('i_1 \\Pne j,') && R.includes('i_1 \\Pne j_0,') && !L.includes('i_1 \\Pne j_0')) {
    idx = i;
    break;
  }
}
console.log('idx', idx);
const L = p(s[idx]!);
const R = p(s[idx + 1]!);
console.log('L', fingerprint(L));
console.log('R', fingerprint(R));

const bb = `\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_2,}`;

const check = (lab: string, a: string, b: string) => {
  if (matchesDerivedBbTransition(a, b)) {
    console.log('OK', lab, 'der');
    return true;
  }
  const j = just(154, a, b);
  console.log(j ? 'OK' : 'FAIL', lab, j ?? '');
  return !!j;
};

// Direct should fail; try bring j Ps next to i1 Pne then subst
const mids = [
  L,
  // bubble j Ps next to i1 Pne (currently: i Oc, j Oc, j Ps, i1 Pne j, ...)
  // swap j Ps with i1 Pne? or move i1 Pne left past j Ps (undo last mid)?
  // Better: i1 Pne j, j Ps j0 → i1 Pne j0 via connectivity with adjacent Ps
  p(
    `,i \\Oc i_1,j \\Oc j_0,i_1 \\Pne j,j \\Ps j_0,m \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`
  ),
  p(
    `,i \\Oc i_1,j \\Oc j_0,i_1 \\Pne j_0,j \\Ps j_0,m \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`
  ),
  R,
];
for (let i = 0; i < mids.length - 1; i++) check(`${i}`, mids[i]!, mids[i + 1]!);
