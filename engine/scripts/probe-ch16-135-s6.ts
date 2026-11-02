import { chain } from './probe-ch16-135-lib';

const B = '\\Bb{m \\Pc t}{,\\Ot n,}{,i \\Od n,}';
const Bn = '\\Bb{n \\Pu}{,n \\Os,\\Tc c_1,}{,n \\Os,\\Tc c_2,}';
const mk = (...parts: string[]) => ',' + parts.join(',') + ',';

const L = mk('i \\Ob m_1', 'm_1 \\Pc j', 'm_1 \\Os', 'i \\nPu', 'i \\Ob m', B, 'm \\Os', Bn);
const R = mk('i \\nPu', 'i \\Ob m_1', 'i \\Ob m', 'm_1 \\Pc j', B, 'm_1 \\Os', 'm \\Os', Bn);

const M1 = mk('i \\Ob m_1', 'm_1 \\Pc j', 'i \\nPu', 'm_1 \\Os', 'i \\Ob m', B, 'm \\Os', Bn);
const M2 = mk('i \\Ob m_1', 'i \\nPu', 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m', B, 'm \\Os', Bn);
const M3 = mk('i \\nPu', 'i \\Ob m_1', 'm_1 \\Pc j', 'm_1 \\Os', 'i \\Ob m', B, 'm \\Os', Bn);
const M4 = mk('i \\nPu', 'i \\Ob m_1', 'm_1 \\Pc j', 'i \\Ob m', 'm_1 \\Os', B, 'm \\Os', Bn);
const M5 = mk('i \\nPu', 'i \\Ob m_1', 'i \\Ob m', 'm_1 \\Pc j', 'm_1 \\Os', B, 'm \\Os', Bn);
const P1 = mk(
  'i \\nPu',
  'i \\Ob m_1',
  'i \\Ob m',
  'm_1 \\Pc j',
  '\\Bb{m \\Pc t}{,m_1 \\Os,\\Ot n,}{,m_1 \\Os,i \\Od n,}',
  'm \\Os',
  Bn
);
const P2a = mk(
  'i \\nPu',
  'i \\Ob m_1',
  'i \\Ob m',
  'm_1 \\Pc j',
  '\\Bb{m \\Pc t}{,\\Ot n,m_1 \\Os,}{,m_1 \\Os,i \\Od n,}',
  'm \\Os',
  Bn
);
const P2b = mk(
  'i \\nPu',
  'i \\Ob m_1',
  'i \\Ob m',
  'm_1 \\Pc j',
  '\\Bb{m \\Pc t}{,\\Ot n,m_1 \\Os,}{,i \\Od n,m_1 \\Os,}',
  'm \\Os',
  Bn
);

chain('s6 manual', [L, M1, M2, M3, M4, M5, P1, P2a, P2b, R]);
