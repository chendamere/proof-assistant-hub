import { just, ensure, checkPath, fingerprint, stepsFor } from './ch26-lab';

const off = stepsFor(31);
const path = [
  ...off.slice(0, 6),
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_1 \\nPs r_2,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,m_1 \\nPs r_2,r_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,r_1 \\nPs r_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPs r_2,r_1 \\nPs r_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,r_1 \\nPs r_2,m_2 \\nPs r_1,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,r_1 \\nPs r_2,m_2 \\nPs r_1,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPs r_2,r_1 \\nPs r_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,r_1 \\nPs r_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,m_1 \\nPs r_2,r_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_1 \\nPs r_2,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // after drop nPe: gradual move r2 Od left
  ',r_1 \\Od m_1,r_1 \\nPs r_2,r_2 \\Od m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // finer: swap r2 Od with r1 nPs first? currently order is r1 Od, r1 nPs, r2 Od
  // try: r1 Od, r2 Od, r1 nPs
  ',r_1 \\Od m_1,r_2 \\Od m_2,r_1 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_2 \\Od m_2,r_1 \\Od m_1,r_1 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_2 \\Od m_2,r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_2 \\Od m_2,r_1 \\nPs r_2,Ins(m_2;r_2),r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // need m2 Os next to Ins(m2) for fold
  ',r_2 \\Od m_2,r_1 \\nPs r_2,Ins(m_2;r_2),m_2 \\Os,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
  ',r_1 \\nPs r_2,r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
  ',r_1 \\nPs r_2,Cpo(r_2),r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
  ',r_1 \\nPs r_2,Cpo(r_2),Cpo(r_1),',
].map(ensure);

const f = checkPath(31, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}
