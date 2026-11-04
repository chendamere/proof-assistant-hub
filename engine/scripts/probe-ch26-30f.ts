import { just, ensure, checkPath, fingerprint } from './ch26-lab';

const subst = [
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // bubble m1 Pe n1 next to n1 nPe
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,m_1 \\Pe n_1,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,m_1 \\Pe n_1,m_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // nPe-sym
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,m_1 \\Pe n_1,n_2 \\nPe m_1,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // Pe-sym n2, bubble next to n2 nPe m1
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,m_2 \\Pe n_2,m_1 \\Pe n_1,n_2 \\nPe m_1,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,m_1 \\Pe n_1,m_2 \\Pe n_2,n_2 \\nPe m_1,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,m_1 \\Pe n_1,m_2 \\Pe n_2,m_2 \\nPe m_1,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // nPe-sym
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,m_1 \\Pe n_1,m_2 \\Pe n_2,m_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // Pe-sym back n1, 51 for n1 nPe m2
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\Pe m_1,m_2 \\Pe n_2,m_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\Pe m_1,m_1 \\nPe m_2,m_2 \\Pe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\Pe m_1,n_1 \\nPe m_2,m_2 \\Pe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // Pe-sym back n2, reorder to target
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\Pe m_1,n_1 \\nPe m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
].map(ensure);

console.log('subst');
const f = checkPath(30, subst);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(subst[f]!));
  console.log('R', fingerprint(subst[f + 1]!));
}
