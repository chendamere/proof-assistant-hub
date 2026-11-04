import { just, ensure, checkPath, fingerprint } from './ch26-lab';

console.log(
  'nPe Pe chain',
  just(30, ',n_1 \\nPe n_2,n_2 \\Pe m_2,', ',n_1 \\nPe m_2,n_2 \\Pe m_2,') ?? 'FAIL'
);
console.log(
  'nPe Pe keep both forms',
  just(30, ',n_1 \\nPe n_2,n_2 \\Pe m_2,', ',n_1 \\nPe n_2,n_1 \\nPe m_2,n_2 \\Pe m_2,') ?? 'FAIL'
);

// Read rule at 19828
import { theorems } from '../../src/data/theorems';
const r = theorems.find((t) => t.leftSide.includes('i \\nPe j, j \\Pe m'));
console.log('rule', r?.id, r?.leftSide, '=>', r?.rightSide);

const subst = [
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // bubble n2 Pe next to one n1 nPe n2
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\nPe n_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // apply nPe-Pe chain on first duplex copy
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\nPe m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // reorder to match target (n2 Pe back)
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
].map(ensure);
console.log('\nsubst');
const f = checkPath(30, subst);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(subst[f]!));
  console.log('R', fingerprint(subst[f + 1]!));
}
