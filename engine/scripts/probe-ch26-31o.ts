import { just, ensure, checkPath, fingerprint } from './ch26-lab';

// Does compound unfold of both Cpo work?
console.log(
  'both unfold',
  just(
    31,
    ',r_1 \\nPs r_2,Cpo(r_1),Cpo(r_2),',
    ',r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,'
  ) ?? 'FAIL'
);

const full = [
  ',r_1 \\nPs r_2,Cpo(r_1),Cpo(r_2),',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,Cpo(r_2),',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_1;r_1),r_2 \\Od m_2,Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_1 \\nPs r_2,Ins(m_1;r_1),r_2 \\Od m_2,Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_1 \\nPs r_2,r_2 \\Od m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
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
  ',r_1 \\Od m_1,r_1 \\nPs r_2,r_2 \\Od m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,r_1 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_2 \\Od m_2,r_1 \\Od m_1,r_1 \\nPs r_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_2 \\Od m_2,r_1 \\nPs r_2,r_1 \\Od m_1,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_2 \\Od m_2,r_1 \\nPs r_2,Ins(m_2;r_2),r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,',
  ',r_2 \\Od m_2,r_1 \\nPs r_2,Ins(m_2;r_2),m_2 \\Os,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
  ',r_1 \\nPs r_2,r_2 \\Od m_2,Ins(m_2;r_2),m_2 \\Os,r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
  ',r_1 \\nPs r_2,Cpo(r_2),r_1 \\Od m_1,Ins(m_1;r_1),m_1 \\Os,',
  ',r_1 \\nPs r_2,Cpo(r_2),Cpo(r_1),',
].map(ensure);

const f = checkPath(31, full, false);
console.log(f < 0 ? 'FULL OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(full[f]!));
  console.log('R', fingerprint(full[f + 1]!));
  checkPath(31, full.slice(f, f + 2));
}
