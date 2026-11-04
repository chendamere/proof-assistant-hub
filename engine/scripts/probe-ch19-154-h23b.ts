import { just, ensure, fingerprint, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const bb = `\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_2,}`;
const L = p(stepsFor(154, 'flat')[23]!);
const R = p(stepsFor(154, 'flat')[24]!);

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
  // add j Ps
  p(
    `,i \\Oc i_1,i \\Ps i_1,i_1 \\Pne j,j \\Oc j_0,j \\Ps j_0,m \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`
  ),
  // drop i Ps
  p(
    `,i \\Oc i_1,i_1 \\Pne j,j \\Oc j_0,j \\Ps j_0,m \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`
  ),
  // i1 Pne past j Oc
  p(
    `,i \\Oc i_1,j \\Oc j_0,i_1 \\Pne j,j \\Ps j_0,m \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`
  ),
  // i1 Pne past j Ps (=R)
  R,
];
console.log('end', fingerprint(mids[mids.length - 1]!) === fingerprint(R));
for (let i = 0; i < mids.length - 1; i++) check(`${i}→${i + 1}`, mids[i]!, mids[i + 1]!);
