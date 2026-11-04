/**
 * Mid-paths for thm154 hops 3,4,7,8.
 */
import { just, ensure, stepsFor, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const s = stepsFor(154, 'flat');

const check = (label: string, a: string, b: string) => {
  if (fingerprint(a) === fingerprint(b)) {
    console.log(`OK  ${label}: identity`);
    return true;
  }
  if (matchesDerivedBbTransition(a, b)) {
    console.log(`OK  ${label}: derived`);
    return true;
  }
  const j = just(154, a, b);
  console.log(`${j ? 'OK ' : 'FAIL'} ${label}: ${j ?? 'no'}`);
  return !!j;
};

const bb = `\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_2,}`;

console.log('=== hop3: bubble Rc(i_1;m_1) past jOc,mOc to after Rc(j_0;m_0) ===');
{
  const L = p(s[3]!);
  const R = p(s[4]!);
  const mids = [
    L,
    // Rc(i1) past j Oc
    p(`,i \\Pne j,i \\Oc i_1,m \\Oc m_1,j \\Oc j_0,Rc(i_1;m_1),m \\Oc m_0,Rc(j_0;m_0),${bb}`),
    // Rc(i1) past m Oc
    p(`,i \\Pne j,i \\Oc i_1,m \\Oc m_1,j \\Oc j_0,m \\Oc m_0,Rc(i_1;m_1),Rc(j_0;m_0),${bb}`),
    // swap Rcs
    R,
  ];
  console.log('end match', fingerprint(mids[mids.length - 1]!) === fingerprint(R));
  for (let i = 0; i < mids.length - 1; i++) check(`3.${i}`, mids[i]!, mids[i + 1]!);
}

console.log('\n=== hop4: m Oc m_1 past j Oc, reorder with m Oc m_0 ===');
{
  const L = p(s[4]!);
  const R = p(s[5]!);
  const mids = [
    L,
    // m Oc m_1 past j Oc
    p(`,i \\Pne j,i \\Oc i_1,j \\Oc j_0,m \\Oc m_1,m \\Oc m_0,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`),
    // swap m Oc m_1 with m Oc m_0
    R,
  ];
  console.log('end match', fingerprint(mids[mids.length - 1]!) === fingerprint(R));
  for (let i = 0; i < mids.length - 1; i++) check(`4.${i}`, mids[i]!, mids[i + 1]!);
}

console.log('\n=== hop7: m_0 Ps m_1 → i Ps i_1 ===');
{
  const L = p(s[7]!);
  const R = p(s[8]!);
  console.log('L', fingerprint(L));
  console.log('R', fingerprint(R));
  // Try stepwise: drop m0 Ps m1? add i Ps i1? via create-copy
  // L has: m0 Ps m1, m0 Pne m1
  // R has: i Ps i1, m0 Pne m1
  const mids = [
    L,
    // introduce i Ps i1 (copy from Oc)
    p(
      `,i \\Pne j,i \\Oc i_1,i \\Ps i_1,j \\Oc j_0,m \\Oc m_0,m \\Oc m_1,m_0 \\Ps m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`
    ),
    // drop m0 Ps m1
    R,
  ];
  for (let i = 0; i < mids.length - 1; i++) check(`7.${i}`, mids[i]!, mids[i + 1]!);
}

console.log('\n=== hop8: reorder i Pne j past i Oc,i Ps ===');
{
  const L = p(s[8]!);
  const R = p(s[9]!);
  const mids = [
    L,
    // i Pne past i Oc
    p(
      `,i \\Oc i_1,i \\Pne j,i \\Ps i_1,j \\Oc j_0,m \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1,Rc(j_0;m_0),Rc(i_1;m_1),${bb}`
    ),
    // i Pne past i Ps (or swap Ps with Pne)
    R,
  ];
  for (let i = 0; i < mids.length - 1; i++) check(`8.${i}`, mids[i]!, mids[i + 1]!);
}
