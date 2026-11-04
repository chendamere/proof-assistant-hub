import { just, ensure, checkPath, fingerprint } from './ch26-lab';

console.log(
  '199',
  just(31, ',r_1 \\Od m_1,r_1 \\nPs r_2,', ',r_1 \\Od m_1,m_1 \\nPs r_2,r_1 \\nPs r_2,') ?? 'FAIL'
);
console.log(
  '199 only add',
  just(31, ',r_1 \\Od m_1,r_1 \\nPs r_2,', ',r_1 \\Od m_1,m_1 \\nPs r_2,') ?? 'FAIL'
);

const add = [
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
].map(ensure);
console.log('\nadd nPs');
checkPath(31, add);

// Ins swap already works - compound reorder fails may need derived bubbling
console.log(
  'reorder 6',
  just(
    31,
    ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
    ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,'
  ) ?? 'FAIL'
);

console.log(
  'fold one then other',
  just(
    31,
    ',r_1 \\nPs r_2,r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
    ',r_1 \\nPs r_2,Cpo(r_2),r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,'
  ) ?? 'FAIL'
);
console.log(
  'fold second',
  just(
    31,
    ',r_1 \\nPs r_2,Cpo(r_2),r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
    ',r_1 \\nPs r_2,Cpo(r_2),Cpo(r_1),'
  ) ?? 'FAIL'
);
