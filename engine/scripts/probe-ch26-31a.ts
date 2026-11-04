import { dumpFails, just, fingerprint } from './ch26-lab';

dumpFails(31);

console.log('\nkey hops');
console.log(
  'add nPs',
  just(
    31,
    ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
    ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,'
  ) ?? 'FAIL'
);
console.log(
  'add nPs one',
  just(31, ',r_1 \\Od m_1,Ins(m_1;r_1),r_1 \\nPs r_2,', ',r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\nPs r_2,r_1 \\nPs r_2,') ??
    'FAIL'
);
console.log(
  'Ins swap',
  just(
    31,
    ',Ins(m_1;r_1),Ins(m_2;r_2),',
    ',Ins(m_2;r_2),Ins(m_1;r_1),'
  ) ?? 'FAIL'
);
console.log(
  'fold Cpo',
  just(
    31,
    ',r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,',
    ',Cpo(r_2),'
  ) ?? 'FAIL'
);
console.log(
  'fold both',
  just(
    31,
    ',r_1 \\nPs r_2,r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
    ',r_1 \\nPs r_2,Cpo(r_2),Cpo(r_1),'
  ) ?? 'FAIL'
);
