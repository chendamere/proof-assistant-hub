/**
 * Probe soft/identical rules that could justify base 14->15 and 17->18.
 */
import { just, fingerprint as fp, stepsFor, ensure } from './ch27-lab';

function hop(a: string, b: string) {
  return just(84, a, b) ?? null;
}
const steps = stepsFor(84, 'base').map(fp);

console.log('=== identical-80 directions ===');
console.log(
  'fwd jPu->iPu',
  hop(fp(',k_1 \\Ps k_2,k_2 \\Pu,'), fp(',k_1 \\Ps k_2,k_1 \\Pu,'))
);
console.log(
  'rev iPu->jPu',
  hop(fp(',k_1 \\Ps k_2,k_1 \\Pu,'), fp(',k_1 \\Ps k_2,k_2 \\Pu,'))
);

console.log('\n=== rcpo-7 IsCpo transfer ===');
console.log(
  'fwd',
  hop(fp(',k_1 \\Ps k_2,IsCpo(k_1;r_10),'), fp(',k_1 \\Ps k_2,IsCpo(k_2;r_10),'))
);
console.log(
  'rev',
  hop(fp(',k_1 \\Ps k_2,IsCpo(k_2;r_10),'), fp(',k_1 \\Ps k_2,IsCpo(k_1;r_10),'))
);

console.log('\n=== soft IsCpo ~ nPc Pu ===');
console.log(
  'unfold IsCpo',
  hop(fp(',IsCpo(i;r_10),'), fp(',i \\nPc r_10,r_10 \\Pu,'))
);
console.log(
  'fold IsCpo',
  hop(fp(',i \\nPc r_10,r_10 \\Pu,'), fp(',IsCpo(i;r_10),'))
);

console.log('\n=== with Rcpo context: add IsCpo via soft ===');
console.log(
  'IsCpo Rcpo ~ nPc Pu Rcpo?',
  hop(fp(',IsCpo(i;r_10),Rcpo(i;r_10),'), fp(',i \\nPc r_10,r_10 \\Pu,Rcpo(i;r_10),'))
);

// Try: from k1 Pu + k1 Ps k2, get k2 Pu then use soft
console.log('\n=== build path toward 14->15 ===');
{
  const L = steps[14]!;
  // step1: transfer Pu k1 -> k2 via identical-80 rev
  let cur = L;
  function tryHop(label: string, next: string) {
    const j = hop(cur, next);
    console.log(label, j ?? 'NO');
    if (j) cur = fp(next);
    return !!j;
  }
  // Find k1 Pu and replace/add k2 Pu
  // identical-80 rev: k1 Ps k2, k1 Pu -> k1 Ps k2, k2 Pu  (if soft reverse)
  const a = ensure(L)
    .replace(/k_1 \\Pu/, 'k_2 \\Pu'); // wrong - need proper
  void a;

  // Proper: insert k2 Pu via identical after bubbling
  console.log(
    'minimal identical rev in full L context — try swap Pu label only',
    hop(
      L,
      fp(L.replace('k_1 \\Pu', 'k_2 \\Pu'))
    )
  );
  console.log(
    'add k2 Pu keeping k1 Pu',
    hop(
      fp(',k_1 \\Ps k_2,k_1 \\Pu,Rcpo(i;r_10),'),
      fp(',k_1 \\Ps k_2,k_1 \\Pu,k_2 \\Pu,Rcpo(i;r_10),')
    )
  );
  // soft ~ means can drop or keep?
  console.log(
    'identical soft?',
    hop(fp(',k_1 \\Ps k_2,k_1 \\Pu,'), fp(',k_1 \\Ps k_2,k_1 \\Pu,k_2 \\Pu,'))
  );
}

console.log('\n=== Pnm Oc soft ===');
console.log(
  'more-less-10',
  hop(
    fp(',i \\Pnm j,'),
    fp(',i \\Oc i_0,j \\Oc j_0,Rc(i_0;j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,')
  )
);
console.log(
  'with IsCpo Rcpo context as in proof',
  hop(
    fp(',i \\Pnm j,IsCpo(i;r_10),Rcpo(i;r_10),Rcpo(j;r_20),'),
    fp(
      ',i \\Pnm j,i \\Oc i_0,j \\Oc j_0,i_0 \\Pnm j_0,i_0 \\Os,j_0 \\Os,IsCpo(i;r_10),Rcpo(i;r_10),Rcpo(j;r_20),'
    )
  )
);

// Search soft theorems that produce i0 Pnm j0
import { theorems } from '../../src/data/theorems';
const hits = theorems.filter(
  (t) =>
    t.rightSide.includes('i_0 \\Pnm j_0') ||
    t.rightSide.includes('\\Pnm j_0') ||
    (t.leftSide.includes('\\Pnm') && t.rightSide.includes('\\Oc'))
);
console.log('\n theorems with Pnm+Oc:', hits.length);
for (const t of hits.slice(0, 25)) {
  console.log(t.id);
  console.log('  L', t.leftSide.slice(0, 100));
  console.log('  R', t.rightSide.slice(0, 120));
}
