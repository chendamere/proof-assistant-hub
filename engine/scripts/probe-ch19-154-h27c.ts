/**
 * Right-operand Pne subst via Ps: flip Pne, flip Ps, apply 151, flip back.
 */
import { just, ensure, fingerprint, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const s = stepsFor(154, 'flat');
const L = p(s[27]!);
const R = p(s[28]!);
const bb = `\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_2,}`;
const tail = `m \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`;

const check = (lab: string, a: string, b: string) => {
  if (fingerprint(a) === fingerprint(b)) {
    console.log('OK', lab, 'id');
    return true;
  }
  if (matchesDerivedBbTransition(a, b)) {
    console.log('OK', lab, 'der');
    return true;
  }
  const j = just(154, a, b);
  console.log(j ? 'OK' : 'FAIL', lab, j ?? '');
  return !!j;
};

// L: i Oc, j Oc, j Ps j0, i1 Pne j, tail
// Want: i Oc, j Oc, j Ps j0, i1 Pne j0, tail
const mids = [
  L,
  // flip Pne: i1 Pne j → j Pne i1
  p(`,i \\Oc i_1,j \\Oc j_0,j \\Ps j_0,j \\Pne i_1,${tail}`),
  // flip Ps: j Ps j0 → j0 Ps j
  p(`,i \\Oc i_1,j \\Oc j_0,j_0 \\Ps j,j \\Pne i_1,${tail}`),
  // reorder to j0 Ps j, j Pne i1 adjacent (already are)
  // apply 151: j0 Ps j, j Pne i1 → j0 Ps j, j0 Pne i1
  p(`,i \\Oc i_1,j \\Oc j_0,j_0 \\Ps j,j_0 \\Pne i_1,${tail}`),
  // flip Pne: j0 Pne i1 → i1 Pne j0
  p(`,i \\Oc i_1,j \\Oc j_0,j_0 \\Ps j,i_1 \\Pne j_0,${tail}`),
  // flip Ps: j0 Ps j → j Ps j0
  R,
];
console.log('end', fingerprint(mids[mids.length - 1]!) === fingerprint(R));
for (let i = 0; i < mids.length - 1; i++) check(`${i}→${i + 1}`, mids[i]!, mids[i + 1]!);
