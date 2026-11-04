/**
 * Probe Oc/Pnm expansion and what enables k2 nPc/Pu adds for base 14-18.
 */
import { just, fingerprint as fp, ensure, stepsFor } from './ch27-lab';
import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';

function hop(a: string, b: string) {
  return just(84, a, b) ?? null;
}

console.log('=== more-less-10 contexts ===');
console.log('bare', hop(fp(',i \\Pnm j,'), fp(',i \\Oc i_0,j \\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,')));
console.log(
  '+IsCpo',
  hop(
    fp(',i \\Pnm j,IsCpo(i;r_10),'),
    fp(',i \\Pnm j,i \\Oc i_0,j \\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,IsCpo(i;r_10),')
  )
);
console.log(
  '+Rcpo',
  hop(
    fp(',i \\Pnm j,Rcpo(i;r_10),'),
    fp(',i \\Pnm j,i \\Oc i_0,j \\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,Rcpo(i;r_10),')
  )
);
console.log(
  '+IsCpo+Rcpo',
  hop(
    fp(',i \\Pnm j,IsCpo(i;r_10),Rcpo(i;r_10),'),
    fp(
      ',i \\Pnm j,i \\Oc i_0,j \\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,IsCpo(i;r_10),Rcpo(i;r_10),'
    )
  )
);

// Proof shape: Oc + i0 Pnm j0 + Os (NO Rc, NO nPu)
console.log('\n=== proof-shaped Oc expand ===');
const proofR =
  ',i \\Pnm j,i \\Oc i_0,j \\Oc j_0,i_0 \\Pnm j_0,i_0 \\Os,j_0 \\Os,IsCpo(i;r_10),Rcpo(i;r_10),Rcpo(j;r_20),';
console.log(
  'from Pnm+IsCpo+Rcpos',
  hop(fp(',i \\Pnm j,IsCpo(i;r_10),Rcpo(i;r_10),Rcpo(j;r_20),'), fp(proofR))
);
console.log(
  'with k2 nPc Pu catalysts',
  hop(
    fp(',i \\Pnm j,IsCpo(i;r_10),k_2 \\nPc r_10,k_2 \\Pu,Rcpo(i;r_10),Rcpo(j;r_20),'),
    fp(proofR)
  )
);

// Search all rules whose RHS has Oc and Pnm and Os
const all = [...axioms, ...definitions, ...theorems];
const hits = all.filter((t) => {
  const r = t.rightSide;
  return r.includes('\\Oc') && r.includes('\\Os') && (r.includes('\\Pnm') || t.leftSide.includes('\\Pnm'));
});
console.log('\nOc+Os+Pnm rules', hits.length);
for (const t of hits) {
  console.log(t.id);
  console.log('  L', t.leftSide.slice(0, 110));
  console.log('  R', t.rightSide.slice(0, 140));
}

// Also search soft theorems in Rcpo chapter mentioning Oc
const ocRcpo = theorems.filter(
  (t) =>
    t.id.includes('rcpo') &&
    (t.leftSide.includes('\\Oc') || t.rightSide.includes('\\Oc') || t.leftSide.includes('\\Ot'))
);
console.log('\nrcpo Oc/Ot', ocRcpo.length);
for (const t of ocRcpo.slice(0, 30)) {
  console.log(t.id);
  console.log('  L', t.leftSide.slice(0, 100));
  console.log('  R', t.rightSide.slice(0, 120));
}
