import { just, ensure, checkPath } from './ch26-lab';

const tests: [string, string, string][] = [
  ['bare', ',r_2 \\Od m_2,', ',r_2 \\Od m_2,m_2 \\nPs r_1,'],
  ['with Os', ',r_2 \\Od m_2,m_2 \\Os,', ',r_2 \\Od m_2,m_2 \\nPs r_1,m_2 \\Os,'],
  [
    'with Ins',
    ',r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,',
    ',r_2 \\Od m_2,m_2 \\nPs r_1,Ins(m_2;r_2),m_2 \\Os,',
  ],
  [
    'after m2 nPs r2',
    ',r_2 \\Od m_2,m_2 \\nPs r_2,',
    ',r_2 \\Od m_2,m_2 \\nPs r_2,m_2 \\nPs r_1,',
  ],
  [
    'ctx short',
    ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,',
    ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,m_2 \\nPs r_1,',
  ],
  [
    'insert next to Od',
    ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
    ',r_1 \\Od m_1,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ],
  [
    'only add after Od2',
    ',r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),',
    ',r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),',
  ],
];

for (const [n, a, b] of tests) {
  console.log(n, just(31, a, b) ?? 'FAIL');
}

// Can we drop m2 nPs r1 after? 199 is ~ so maybe reversible?
console.log(
  'drop 199',
  just(31, ',r_2 \\Od m_2,m_2 \\nPs r_1,', ',r_2 \\Od m_2,') ?? 'FAIL'
);
console.log(
  'drop nPs alone',
  just(31, ',m_2 \\nPs r_1,', ',') ?? 'FAIL'
);
