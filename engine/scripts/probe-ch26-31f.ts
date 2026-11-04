import { dumpFails, just, ensure, checkPath, fingerprint } from './ch26-lab';

dumpFails(31);

console.log(
  'bare Ins',
  just(31, ',Ins(m_1;r_1),Ins(m_2;r_2),', ',Ins(m_2;r_2),Ins(m_1;r_1),') ?? 'FAIL'
);
console.log(
  'with nPe adj',
  just(
    31,
    ',m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),',
    ',m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),'
  ) ?? 'FAIL'
);
console.log(
  'full hyp',
  just(
    31,
    ',m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),',
    ',m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),'
  ) ?? 'FAIL'
);
console.log(
  'current fail context',
  just(
    31,
    ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
    ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,'
  ) ?? 'FAIL'
);

// Need m2 nPs r1? Currently have m2 nPs r2 and m1 nPs r2 and r1 nPs r2
console.log(
  'add m2 nPs r1?',
  just(
    31,
    ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),',
    ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_1,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),'
  ) ?? 'FAIL'
);

// Try path with correct hyp for assign-12
const path = [
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  // reorder for swap hyp: need m1 nPe, m1 nPs r2, m2 nPs r1, r1 nPs r2
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
].map(ensure);
console.log('\npartial');
checkPath(31, path);
