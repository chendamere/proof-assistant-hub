import { just, ensure, checkPath, fingerprint } from './ch26-lab';

const path = [
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // add Pe for r1
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // add Pe for r2
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
].map(ensure);
console.log('add Pes');
checkPath(30, path);

// step4: duplex nPe then subst one via Pe chain
console.log('\nsubst');
console.log(
  'dup nPe',
  just(
    30,
    ',n_1 \\Pe m_1,n_2 \\Pe m_2,n_1 \\nPe n_2,',
    ',n_1 \\Pe m_1,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,'
  ) ?? 'FAIL'
);

// Look for nPe subst rules
import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';
for (const r of [...axioms, ...theorems]) {
  const s = r.leftSide + '=>' + r.rightSide;
  if (/\\nPe/.test(s) && /\\Pe/.test(s) && (s.match(/\\nPe/g) ?? []).length >= 1) {
    if (/nPe.*Pe|Pe.*nPe/.test(s.replace(/\s/g, '')) || /\\Pe/.test(r.leftSide) && /\\nPe/.test(r.rightSide)) {
      if (/identical|null|value|subst|Pe/.test(r.id) && /nPe/.test(s)) {
        console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
      }
    }
  }
}

console.log(
  '73?',
  just(30, ',n_1 \\Pe m_1,n_1 \\nPe n_2,', ',n_1 \\Pe m_1,m_1 \\nPe n_2,') ?? 'FAIL'
);
console.log(
  '74?',
  just(30, ',n_2 \\Pe m_2,n_1 \\nPe n_2,', ',n_2 \\Pe m_2,n_1 \\nPe m_2,') ?? 'FAIL'
);
console.log(
  'sym Pe then',
  just(30, ',n_1 \\Pe m_1,', ',m_1 \\Pe n_1,') ?? 'FAIL'
);

// Path for subst: from duplex n1 nPe n2
const subst = [
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
  // use Pe on n2 side: n1 nPe n2 + n2 Pe m2 => n1 nPe m2
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,',
].map(ensure);
console.log('\ndirect subst hop');
checkPath(30, subst);

// drop Pes one at a time
const drop = [
  ',r_1 \\Od n_1,r_1 \\Od m_1,n_1 \\Pe m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,m_1 \\nPe m_2,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_2 \\Pe m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,m_1 \\nPe m_2,',
  ',r_1 \\Od n_1,r_1 \\Od m_1,r_2 \\Od n_2,r_2 \\Od m_2,n_1 \\nPe n_2,n_1 \\Os,n_2 \\Os,m_1 \\nPe m_2,',
].map(ensure);
console.log('\ndrop');
checkPath(30, drop);
