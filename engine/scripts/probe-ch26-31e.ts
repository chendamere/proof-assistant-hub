import { just, ensure, checkPath, fingerprint } from './ch26-lab';

const path = [
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_1 \\nPs r_2,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  // bubble r2 Od left
  ',r_1 \\Od m_1,r_1 \\nPs r_2,r_2 \\Od m_2,m_1 \\nPs r_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  // Ins swap
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // reverse reorder
  ',r_1 \\Od m_1,r_2 \\Od m_2,r_1 \\nPs r_2,m_1 \\nPs r_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_1 \\nPs r_2,r_2 \\Od m_2,m_1 \\nPs r_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_1 \\nPs r_2,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_2,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // drop nPs
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // drop nPe via thm30 reverse (~)
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // reorder toward fold
  ',r_2 \\Od m_2,r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_2 \\Od m_2,r_1 \\nPs r_2,Ins(m_2;r_2),r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
  ',r_1 \\nPs r_2,Cpo(r_2),r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
  ',r_1 \\nPs r_2,Cpo(r_2),Cpo(r_1),',
].map(ensure);

console.log('path');
const f = checkPath(31, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}
