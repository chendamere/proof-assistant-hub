/** Isolate thm140-shaped Pe rename, then h29–h32 if the shape matches. */
import { just, ensure, stepsFor, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition, matchesCommonArmFactor } from '../src/inferenceRules/caseFocus';

const s = stepsFor(154, 'flat').map((x) => ensure(x));

function check(label: string, a: string, b: string): boolean {
  if (fingerprint(a) === fingerprint(b)) {
    console.log(`OK  ${label}: identity`);
    return true;
  }
  if (matchesDerivedBbTransition(a, b)) {
    console.log(`OK  ${label}: derived`);
    return true;
  }
  const t0 = Date.now();
  const j = just(154, a, b);
  console.log(`${j ? 'OK ' : 'FAIL'} ${label}: ${j ?? 'no'} (${Date.now() - t0}ms)`);
  return !!j;
}

const puI = `\\Bb{i_1 \\Pu}{,}{,m_1 \\Pu,}`;
const puJ = `\\Bb{j_0 \\Pu}{,}{,m_0 \\Pu,}`;
const peJ = `\\Bb{j_0 \\Pe m_0}{,\\Tc c_1,}{,\\Tc c_2,}`;
const peI = `\\Bb{i_1 \\Pe m_1}{,\\Tc c_1,}{,\\Tc c_2,}`;
const arm = `{,j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_2,}`;
const peJarm = `\\Bb{j_0 \\Pe m_0}${arm}`;
const peIarm = `\\Bb{i_1 \\Pe m_1}${arm}`;

console.log('--- minimal ---');
check(
  'rev pure',
  ensure(`,i_1 \\Pne j_0,m_1 \\Pne m_0,${puI},${peJ}`),
  ensure(`,i_1 \\Pne j_0,m_1 \\Pne m_0,${puI},${peI}`)
);
check(
  'fwd pure',
  ensure(`,j_0 \\Pne i_1,m_0 \\Pne m_1,${puJ},${peJ}`),
  ensure(`,j_0 \\Pne i_1,m_0 \\Pne m_1,${puJ},${peI}`)
);
check(
  'rev arms',
  ensure(`,i_1 \\Pne j_0,m_1 \\Pne m_0,${puI},${peJarm}`),
  ensure(`,i_1 \\Pne j_0,m_1 \\Pne m_0,${puI},${peIarm}`)
);
check(
  'fwd arms',
  ensure(`,j_0 \\Pne i_1,m_0 \\Pne m_1,${puJ},${peJarm}`),
  ensure(`,j_0 \\Pne i_1,m_0 \\Pne m_1,${puJ},${peIarm}`)
);
check(
  'fwd book-order witnesses pure',
  ensure(`,i_1 \\Pne j_0,m_0 \\Pne m_1,${puJ},${peJ}`),
  ensure(`,i_1 \\Pne j_0,m_0 \\Pne m_1,${puJ},${peI}`)
);

console.log('minimal done');
