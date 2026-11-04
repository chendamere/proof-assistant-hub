import { just, ensure, fingerprint, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const s = stepsFor(154, 'flat');
const L = p(s[30]!);
const R = p(s[31]!);
const bbPu = `\\Bb{i_1 \\Pu}{,}{,m_1 \\Pu,}`;
const bbPe = `\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_2,}`;
const head = `,i \\Oc i_1,j \\Oc j_0,m \\Oc m_0,m \\Oc m_1,`;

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

const mids = [
  L,
  // dup i1
  p(`${head}i_1 \\Pne j_0,i_1 \\Pne j_0,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bbPu},${bbPe}`),
  // dup m0
  p(`${head}i_1 \\Pne j_0,i_1 \\Pne j_0,m_0 \\Pne m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bbPu},${bbPe}`),
  // swap second i1 past first m0? order is i1,i1,m0,m0 — move 2nd i1 past both m0s? 
  // Better: reorder to i1, m0, i1, m0, Rc, Rc
  p(`${head}i_1 \\Pne j_0,m_0 \\Pne m_1,i_1 \\Pne j_0,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bbPu},${bbPe}`),
  // bubble trailing i1 past Rc(j0)
  p(`${head}i_1 \\Pne j_0,m_0 \\Pne m_1,Rc(j_0;m_0),i_1 \\Pne j_0,m_0 \\Pne m_1,Rc(i_1;m_1),${bbPu},${bbPe}`),
  // bubble i1 past Rc(i1) — but m0 is between i1 and Rc(i1). First swap i1 past m0:
  p(`${head}i_1 \\Pne j_0,m_0 \\Pne m_1,Rc(j_0;m_0),m_0 \\Pne m_1,i_1 \\Pne j_0,Rc(i_1;m_1),${bbPu},${bbPe}`),
  // i1 past Rc(i1)
  p(`${head}i_1 \\Pne j_0,m_0 \\Pne m_1,Rc(j_0;m_0),m_0 \\Pne m_1,Rc(i_1;m_1),i_1 \\Pne j_0,${bbPu},${bbPe}`),
  // m0 past Rc(i1)
  p(`${head}i_1 \\Pne j_0,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),m_0 \\Pne m_1,i_1 \\Pne j_0,${bbPu},${bbPe}`),
  // swap m0 and i1 to match R order
  R,
];
console.log('end', fingerprint(mids[mids.length - 1]!) === fingerprint(R));
for (let i = 0; i < mids.length - 1; i++) check(`${i}→${i + 1}`, mids[i]!, mids[i + 1]!);
