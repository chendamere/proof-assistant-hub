import { just, ensure, checkPath, fingerprint, stepsFor } from './ch26-lab';

const path = [
  // start (official)
  ',r_1 \\nPs r_2,Cpo(r_1),Cpo(r_2),',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_1;r_1),r_2 \\Od m_2,Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_1 \\nPs r_2,Ins(m_1;r_1),r_2 \\Od m_2,Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_1 \\nPs r_2,r_2 \\Od m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  // thm30 add nPe
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  // add m1 nPs r2, m2 nPs r1
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  // bubble (from 31j)
  ',r_1 \\Od m_1,r_1 \\nPs r_2,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,m_1 \\nPs r_2,r_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,r_1 \\nPs r_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPs r_2,r_1 \\nPs r_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,r_1 \\nPs r_2,m_2 \\nPs r_1,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  // assign-12 swap
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // reverse bubble / drop nPs — go toward drop form
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,r_1 \\nPs r_2,m_2 \\nPs r_1,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPs r_2,r_1 \\nPs r_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,r_1 \\nPs r_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,m_1 \\nPs r_2,r_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_1 \\nPs r_2,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // drop m2 nPs r1 then m1 nPs r2
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // drop nPe
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  // reorder to fold (gradual)
  ',r_1 \\Od m_1,r_1 \\nPs r_2,r_2 \\Od m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_2 \\Od m_2,r_1 \\Od m_1,r_1 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_2 \\Od m_2,r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_2 \\Od m_2,r_1 \\nPs r_2,Ins(m_2;r_2),r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
  // fold
  ',r_1 \\nPs r_2,Cpo(r_2),r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
  ',r_1 \\nPs r_2,Cpo(r_2),Cpo(r_1),',
].map(ensure);

console.log('full path');
const f = checkPath(31, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
  // try find mid
  console.log('direct rule?', just(31, path[f]!, path[f + 1]!) ?? 'FAIL');
}
