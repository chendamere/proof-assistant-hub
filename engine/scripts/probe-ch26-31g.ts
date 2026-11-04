import { just, ensure, checkPath, fingerprint, dumpFails } from './ch26-lab';

console.log(
  'assign12',
  just(
    31,
    ',m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),',
    ',m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),'
  ) ?? 'FAIL'
);

console.log(
  '199 add m2 nPs r1',
  just(31, ',r_2 \\Od m_2,', ',r_2 \\Od m_2,m_2 \\nPs r_1,') ?? 'FAIL'
);
console.log(
  '199 add beside',
  just(
    31,
    ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
    ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_1,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,'
  ) ?? 'FAIL'
);

// Full swap segment
const swap = [
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  // add m2 nPs r1
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_1,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  // maybe reorder hyp into assign-12 order
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  // swap
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // drop m2 nPs r1, restore order
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
].map(ensure);

console.log('\nswap path');
const f = checkPath(31, swap);
console.log(f < 0 ? 'OK' : 'broke ' + f);
