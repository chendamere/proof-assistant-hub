import { just, stepsFor, ensure, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const s = stepsFor(154, 'flat');
const L = p(s[23]!);
const R = p(s[24]!);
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

console.log('L', fingerprint(L));
console.log('R', fingerprint(R));

// L: i Oc, i Ps i1, i1 Pne j, j Oc, m Oc m0, m Oc m1, m0 Pne m1, Rcs, Bb
// R: i Oc, j Oc, j Ps j0, i1 Pne j, m Oc..., no i Ps
const mids = [
  L,
  // add j Ps j0 via copy-identical
  p(
    `,i \\Oc i_1,i \\Ps i_1,i_1 \\Pne j,j \\Oc j_0,j \\Ps j_0,m \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`
  ),
  // drop i Ps i1 (swap-theorems same operand / create cancel?)
  p(
    `,i \\Oc i_1,i_1 \\Pne j,j \\Oc j_0,j \\Ps j_0,m \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`
  ),
  // reorder i1 Pne past j Oc (and j Ps)
  R,
];
console.log('end', fingerprint(mids[mids.length - 1]!) === fingerprint(R));
for (let i = 0; i < mids.length - 1; i++) check(`${i}`, mids[i]!, mids[i + 1]!);
