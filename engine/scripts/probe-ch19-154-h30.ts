import { just, ensure, fingerprint, stepsFor, checkPath } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const s = stepsFor(154, 'flat');
const L = p(s[30]!);
const R = p(s[31]!);
console.log('L', fingerprint(L));
console.log('R', fingerprint(R));

const bbPu = `\\Bb{i_1 \\Pu}{,}{,m_1 \\Pu,}`;
const bbPe = `\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_2,}`;

const check = (lab: string, a: string, b: string) => {
  if (matchesDerivedBbTransition(a, b)) {
    console.log('OK', lab, 'der');
    return true;
  }
  const j = just(154, a, b);
  console.log(j ? 'OK' : 'FAIL', lab, j ?? '');
  return !!j;
};

// Try: bubble Pnes next to Bb, then atom-into (but that MOVES not copies)
// Try copy one at a time via copy-identical next to itself
const mids = [
  L,
  // duplicate i1 Pne next to itself
  p(
    `,i \\Oc i_1,j \\Oc j_0,m \\Oc m_0,m \\Oc m_1,i_1 \\Pne j_0,i_1 \\Pne j_0,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bbPu},${bbPe}`
  ),
  // duplicate m0 Pne
  p(
    `,i \\Oc i_1,j \\Oc j_0,m \\Oc m_0,m \\Oc m_1,i_1 \\Pne j_0,i_1 \\Pne j_0,m_0 \\Pne m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bbPu},${bbPe}`
  ),
  // bubble the second copies past Rcs to before Bb
  p(
    `,i \\Oc i_1,j \\Oc j_0,m \\Oc m_0,m \\Oc m_1,i_1 \\Pne j_0,m_0 \\Pne m_1,Rc(j_0;m_0),i_1 \\Pne j_0,m_0 \\Pne m_1,Rc(i_1;m_1),${bbPu},${bbPe}`
  ),
  p(
    `,i \\Oc i_1,j \\Oc j_0,m \\Oc m_0,m \\Oc m_1,i_1 \\Pne j_0,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),i_1 \\Pne j_0,m_0 \\Pne m_1,${bbPu},${bbPe}`
  ),
  R,
];
console.log('end', fingerprint(mids[mids.length - 1]!) === fingerprint(R));
for (let i = 0; i < mids.length - 1; i++) check(`${i}`, mids[i]!, mids[i + 1]!);
