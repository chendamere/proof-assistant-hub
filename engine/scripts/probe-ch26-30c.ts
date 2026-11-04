import { just, ensure, checkPath, fingerprint } from './ch26-lab';

console.log(
  '51 chain',
  just(30, ',n_1 \\Pe m_1,m_1 \\nPe n_2,', ',n_1 \\Pe m_1,n_1 \\nPe n_2,') ?? 'FAIL'
);
console.log(
  'sym then 51',
  just(30, ',m_1 \\Pe n_1,n_1 \\nPe n_2,', ',m_1 \\Pe n_1,m_1 \\nPe n_2,') ?? 'FAIL'
);

const subst = [
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // Pe-sym n1 Pe m1
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // bubble m1 Pe next to one n1 nPe n2 and apply 51: m1 Pe n1, n1 nPe n2 => m1 Pe n1, m1 nPe n2
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,n_1 \\nPe n_2,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,m_1 \\nPe n_2,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // Now use n2 Pe m2 with m1 nPe n2: need m1 nPe m2 via Pe-sym n2 + 51
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,m_1 \\nPe n_2,r_2 \\Od n_2,r_2 \\Od m_2,m_2 \\Pe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,m_1 \\Pe n_1,m_1 \\nPe n_2,m_2 \\Pe n_2,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // 51: m1 nPe n2 doesn't match i Pe j, j nPe. Need m2 Pe n2, n2 ... wait m1 nPe n2 with m2 Pe n2 sharing n2
  // Pe-sym back n2 Pe m2, then i nPe j, j Pe m?
].map(ensure);
console.log('\nsubst attempt');
const f = checkPath(30, subst);
console.log(f < 0 ? 'OK' : 'broke ' + f);

// Direct: n1 nPe n2, n2 Pe m2 => n1 nPe m2?
console.log(
  'nPe then Pe',
  just(30, ',n_1 \\nPe n_2,n_2 \\Pe m_2,', ',n_1 \\nPe m_2,n_2 \\Pe m_2,') ?? 'FAIL'
);
console.log(
  'Pe then nPe via sym',
  just(30, ',n_2 \\Pe m_2,n_1 \\nPe n_2,', ',m_2 \\Pe n_2,n_1 \\nPe n_2,') ?? 'FAIL'
);
console.log(
  'then 51 flipped?',
  just(30, ',m_2 \\Pe n_2,n_1 \\nPe n_2,', ',m_2 \\Pe n_2,n_1 \\nPe m_2,') ?? 'FAIL'
);

// Try: n2 Pe m2, n1 nPe n2 - reorder nPe next to Pe right side
// 51 needs i Pe j, j nPe m. So Pe-sym m2 Pe n2 doesn't give nPe on right of Pe with n1.
// Alternative: Pe-sym n1 nPe n2 => n2 nPe n1? Is nPe symmetric?
console.log('nPe sym', just(30, ',n_1 \\nPe n_2,', ',n_2 \\nPe n_1,') ?? 'FAIL');
console.log(
  '51 with nPe sym',
  just(30, ',n_2 \\Pe m_2,n_2 \\nPe n_1,', ',n_2 \\Pe m_2,n_2 \\nPe ...') ?? 'skip'
);
console.log(
  '51: n2 Pe m2, n2 nPe n1 => n2 Pe m2, n2 nPe? no that keeps left',
  just(30, ',n_2 \\Pe m_2,n_2 \\nPe n_1,', ',n_2 \\Pe m_2,m_2 \\nPe n_1,') ?? 'FAIL'
);
// Wait 51: i Pe j, j nPe m => i Pe j, i nPe m. So i=n2, j=m2, need m2 nPe n1.
console.log(
  'after get m2 nPe n1',
  just(30, ',n_2 \\Pe m_2,m_2 \\nPe n_1,', ',n_2 \\Pe m_2,n_2 \\nPe n_1,') ?? 'FAIL'
);
