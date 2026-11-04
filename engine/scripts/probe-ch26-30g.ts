import { ensure, checkPath, fingerprint, stepsFor, just } from './ch26-lab';

const full = [
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,',
  ',r_1 \\Od n_1,r_2 \\Od n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,r_1 \\Od m_1,r_2 \\Od m_2,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // split Pe add
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // duplex nPe
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // subst mids (from 30f)
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,m_1 \\Pe n_1,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,m_1 \\Pe n_1,m_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,m_1 \\Pe n_1,n_2 \\nPe m_1,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,m_2 \\Pe n_2,m_1 \\Pe n_1,n_2 \\nPe m_1,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,m_1 \\Pe n_1,m_2 \\Pe n_2,n_2 \\nPe m_1,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,m_1 \\Pe n_1,m_2 \\Pe n_2,m_2 \\nPe m_1,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,m_1 \\Pe n_1,m_2 \\Pe n_2,m_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\Pe m_1,m_2 \\Pe n_2,m_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\Pe m_1,m_1 \\nPe m_2,m_2 \\Pe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\Pe m_1,n_1 \\nPe m_2,m_2 \\Pe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\Pe m_1,n_1 \\nPe m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // continue original: reorder, get m1 nPe m2 (already have!), drop one nPe, etc.
  // Original step after subst target was already at n1 nPe m2. Next original:
  // ,... n2 Pe, n1 Pe, n1 nPe m2, n1 nPe n2 ...
  // ,... n2 Pe, n1 Pe, m1 nPe m2, n1 nPe n2 ...  (we may already have m1 nPe from earlier - currently n1 nPe m2)
  // Get m1 nPe m2 via 51 again quickly:
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\Pe m_1,n_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,m_1 \\Pe n_1,n_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,m_1 \\Pe n_1,m_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\Pe m_1,m_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // drop one nPe (n1 nPe n2), reorder, drop Pes
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,m_1 \\nPe m_2,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,m_1 \\nPe m_2,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,m_1 \\nPe m_2,',
  ',r_1 \\Od n_1,r_2 \\Od n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,',
  ',r_1 \\nPs r_2,r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,',
].map(ensure);

console.log('FULL');
const f = checkPath(30, full);
console.log(f < 0 ? 'PATH OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(full[f]!));
  console.log('R', fingerprint(full[f + 1]!));
}
