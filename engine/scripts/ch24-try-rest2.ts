import { just, fingerprint, ensure } from './ch24-lab.ts';
import { matchesDerivedBbTransition, matchesDeleteSimInBbArm } from '../src/inferenceRules/caseFocus';

function show(thm: number, path: string[], label: string) {
  console.log('\n' + label);
  let ok = true;
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(thm, path[i]!, path[i + 1]!);
    if (!j) ok = false;
    console.log(`${i}->${i + 1}:`, (j ?? 'FAIL').padEnd(50), fingerprint(path[i + 1]!));
  }
  console.log(ok ? 'PASS' : 'HAS FAIL');
}

function one(thm: number, a: string, b: string, label: string) {
  const j = just(thm, a, b);
  const d = matchesDerivedBbTransition(ensure(a), ensure(b));
  const s = matchesDeleteSimInBbArm(ensure(a), ensure(b));
  console.log(label, j ?? 'FAIL', 'derived=', d, 'delSim=', s);
}

// === thm 24: apply ~ in both Bb arms ===
one(
  24,
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,\\sim,m \\Ps j,}{,j \\Pn m,Del(j),},',
  '24 true arm sim'
);
one(
  24,
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,\\sim,m \\Ps j,}{,\\sim,m \\Ps j,},',
  '24 both arms sim'
);
one(
  24,
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),m \\Ps j,},',
  '24 both arms dup'
);

show(
  24,
  [
    ',\\Bb{m \\Ps j}{,}{,j \\Pn m,},Del(j),',
    ',\\Bb{m \\Ps j}{,Del(j),}{,j \\Pn m,Del(j),},',
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),},',
    ',\\Bb{m \\Ps j}{,\\sim,m \\Ps j,}{,j \\Pn m,Del(j),},',
    ',\\Bb{m \\Ps j}{,\\sim,m \\Ps j,}{,\\sim,m \\Ps j,},',
    ',\\Bb{m \\Ps j}{,}{,},\\sim,m \\Ps j,',
    ',\\sim,m \\Ps j,',
  ],
  'thm24 full via sim'
);

// === thm 35: drop Pu ===
show(
  35,
  [
    ',m \\Oc m_0,n \\Oc n_0,R(m_0),m_0 \\Pu,R(n_0),n_0 \\Pu,Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,',
    ',m \\Oc m_0,n \\Oc n_0,R(m_0),R(n_0),m_0 \\Pu,n_0 \\Pu,Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,',
    ',m \\Oc m_0,n \\Oc n_0,R(m_0),R(n_0),Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,',
  ],
  'thm35 drop Pu'
);

show(
  35,
  [
    ',m \\Oc m_0,n \\Oc n_0,R(m_0),m_0 \\Pu,R(n_0),n_0 \\Pu,Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,',
    ',m \\Oc m_0,n \\Oc n_0,R(m_0),m_0 \\Pu,R(n_0),Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,',
    ',m \\Oc m_0,n \\Oc n_0,R(m_0),R(n_0),Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,',
  ],
  'thm35 drop one Pu at a time'
);

// === thm 29: drop trailing i Ps j ===
show(
  29,
  [
    ',i \\Pne j,i \\Ps j,Del(j),i \\Ps j,',
    ',i \\Pne j,i \\Ps j,i \\Ps j,Del(j),',
    ',i \\Pne j,i \\Ps j,Del(j),',
  ],
  'thm29 drop trailing'
);

one(29, ',i \\Pne j,i \\Ps j,Del(j),i \\Ps j,', ',i \\Pne j,i \\Ps j,Del(j),', 'thm29 direct');

// === thm 28 step 12: drop i Pne j, Del beside Or ===
one(28, ',i \\Pne j,Del(j),\\Or,', ',\\Or,', 'thm28 drop beside Or');
one(28, ',i \\Pne j,Del(j),\\Or,', ',i \\Pne j,\\Or,', 'thm28 drop Del');
one(28, ',i \\Pne j,\\Or,', ',\\Or,', 'thm28 drop Pne');
