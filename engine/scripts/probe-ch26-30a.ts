import { just, fingerprint, dumpFails, ensure, checkPath } from './ch26-lab';

dumpFails(30);

console.log('\nprobes');
const probes: [string, string, string][] = [
  // step2: add Pe from Od pairs
  [
    'add Pe both',
    ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
    ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ],
  [
    'add Pe one',
    ',r_1 \\Od n_1,r_1 \\Od m_1,',
    ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,',
  ],
  [
    'Od Od Pe rule?',
    ',i \\Od n,i \\Od m,',
    ',i \\Od n,i \\Od m,n \\Pe m,',
  ],
  // step4: n1 nPe n2, n1 nPe n2 => n1 nPe m2, n1 nPe n2 (subst via Pe?)
  [
    'subst nPe via Pe',
    ',n_1 \\Pe m_1,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,',
    ',n_1 \\Pe m_1,n_2 \\Pe m_2,n_1 \\nPe m_2,n_1 \\nPe n_2,',
  ],
  [
    'subst bare',
    ',n_1 \\Pe m_1,n_2 \\Pe m_2,n_1 \\nPe n_2,',
    ',n_1 \\Pe m_1,n_2 \\Pe m_2,n_1 \\nPe m_2,',
  ],
  // step8: drop Pe
  [
    'drop Pe',
    ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,m_1 \\nPe m_2,',
    ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,m_1 \\nPe m_2,',
  ],
];
for (const [lab, a, b] of probes) console.log(lab, just(30, a, b) ?? 'FAIL');
