/**
 * Mid-path for thm154 hop2 using book step spacing (Rc without spaces).
 */
import { just, ensure, stepsFor, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const s = stepsFor(154, 'flat');
const A = p(s[2]!);
const B = p(s[3]!);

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

// Build from book A by successive rewrites — keep Rc(i_1;m_1) spacing
const head = `,i \\Pne j,i \\Oc i_1,m \\Oc m_1,Rc(i_1;m_1),`;
const bb = `\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,\\Tc c_2,}`;
const bbI = `\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,\\Tc c_2,}`;
const bbIM = `\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_2,}`;

const mids = [
  A,
  p(`${head}m_1 \\Os,i_1 \\Os,j \\Oc j_0,m \\Oc m_0,Rc(j_0;m_0),${bb}`),
  p(`${head}m_1 \\Os,j \\Oc j_0,i_1 \\Os,m \\Oc m_0,Rc(j_0;m_0),${bb}`),
  p(`${head}m_1 \\Os,j \\Oc j_0,m \\Oc m_0,i_1 \\Os,Rc(j_0;m_0),${bb}`),
  p(`${head}m_1 \\Os,j \\Oc j_0,m \\Oc m_0,Rc(j_0;m_0),i_1 \\Os,${bb}`),
  p(`${head}m_1 \\Os,j \\Oc j_0,m \\Oc m_0,Rc(j_0;m_0),${bbI}`),
  p(`${head}j \\Oc j_0,m_1 \\Os,m \\Oc m_0,Rc(j_0;m_0),${bbI}`),
  p(`${head}j \\Oc j_0,m \\Oc m_0,m_1 \\Os,Rc(j_0;m_0),${bbI}`),
  p(`${head}j \\Oc j_0,m \\Oc m_0,Rc(j_0;m_0),m_1 \\Os,${bbI}`),
  B,
];

console.log('start==A', fingerprint(mids[0]!) === fingerprint(A));
console.log('end==B', fingerprint(mids[mids.length - 1]!) === fingerprint(B));
console.log('pre-push caf', matchesDerivedBbTransition(mids[8]!, B));

let ok = true;
for (let i = 0; i < mids.length - 1; i++) {
  if (!check(`${i}→${i + 1}`, mids[i]!, mids[i + 1]!)) ok = false;
}
console.log('hop2', ok ? 'PASS' : 'FAIL');

// Emit TeX-ready mid lines (skip first=book2 and last=book3)
if (ok) {
  console.log('\n--- TeX mids (between step2 and step3) ---');
  for (let i = 1; i < mids.length - 1; i++) {
    const t = mids[i]!.replace(/^,/, '').replace(/,$/, '');
    console.log(`\\Rq,${t},\\\\`);
  }
}
