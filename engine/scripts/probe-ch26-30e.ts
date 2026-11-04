import { just, ensure, checkPath, fingerprint } from './ch26-lab';

const subst = [
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // Pe-sym n1
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // 51: m1 Pe n1, n1 nPe n2 => m1 nPe n2 (keep one duplex)
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,m_1 \\nPe n_2,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // nPe-sym m1 nPe n2 => n2 nPe m1
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,n_2 \\nPe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // Pe-sym n2 Pe m2 => m2 Pe n2
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,n_2 \\nPe m_1,r_2 \\Od n_2,r_2 \\Od m_2,m_2 \\Pe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // 51: m2 Pe n2, n2 nPe m1 => m2 nPe m1
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,r_2 \\Od n_2,r_2 \\Od m_2,m_2 \\Pe n_2,m_2 \\nPe m_1,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // nPe-sym m2 nPe m1 => m1 nPe m2
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,r_2 \\Od n_2,r_2 \\Od m_2,m_2 \\Pe n_2,m_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // Pe-sym back m1 Pe n1 => n1 Pe m1; 51: n1 Pe m1, m1 nPe m2 => n1 nPe m2
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,m_2 \\Pe n_2,m_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,m_2 \\Pe n_2,n_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // Pe-sym back m2
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
].map(ensure);

console.log('subst full');
const f = checkPath(30, subst);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(subst[f]!));
  console.log('R', fingerprint(subst[f + 1]!));
}
