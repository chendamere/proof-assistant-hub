import { just, ensure, fingerprint, stepsFor } from './ch19-lab';
import {
  matchesDerivedBbTransition,
  matchesPsPeCondSubstInBb,
  matchesAtomIntoRelBbTrailing,
  matchesCommonArmFactor,
  matchesPeCopyIntoPuFalseArm,
} from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const s = stepsFor(154, 'flat');
const check = (lab: string, a: string, b: string) => {
  if (fingerprint(a) === fingerprint(b)) {
    console.log('OK', lab, 'id');
    return true;
  }
  const flags = [
    matchesPsPeCondSubstInBb(a, b) && 'psPe',
    matchesAtomIntoRelBbTrailing(a, b) && 'atom',
    matchesCommonArmFactor(a, b) && 'caf',
    matchesPeCopyIntoPuFalseArm(a, b) && 'peCopy',
    matchesDerivedBbTransition(a, b) && 'der',
  ].filter(Boolean);
  if (flags.length) {
    console.log('OK', lab, flags.join(','));
    return true;
  }
  const j = just(154, a, b);
  console.log(j ? 'OK' : 'FAIL', lab, j ?? '');
  return !!j;
};

console.log('=== h28 drop jPs + reorder ===');
{
  const L = p(s[28]!),
    R = p(s[29]!);
  const bb = `\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_2,}`;
  const mids = [
    L,
    // drop j Ps via swap-theorems (create cancel)
    p(
      `,i \\Oc i_1,j \\Oc j_0,i_1 \\Pne j_0,m \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`
    ),
    // i1 Pne past m Oc m0
    p(
      `,i \\Oc i_1,j \\Oc j_0,m \\Oc m_0,i_1 \\Pne j_0,m \\Oc m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`
    ),
    // i1 Pne past m Oc m1
    R,
  ];
  for (let i = 0; i < mids.length - 1; i++) check(`28.${i}`, mids[i]!, mids[i + 1]!);
}

console.log('\n=== h30 duplicate Pne before Bb ===');
{
  const L = p(s[30]!),
    R = p(s[31]!);
  check('30 direct', L, R);
}

console.log('\n=== h31 Pe cond subst ===');
{
  const L = p(s[31]!),
    R = p(s[32]!);
  check('31 direct', L, R);
}

console.log('\n=== h32 drop Pu Bb + dups ===');
{
  const L = p(s[32]!),
    R = p(s[33]!);
  check('32 direct', L, R);
}
