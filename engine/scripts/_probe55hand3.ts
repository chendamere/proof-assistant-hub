import { just, hypFor, fingerprint } from './ch27-lab.ts';
const THM = 55;
const hyp = hypFor(THM, 0);
const fp = fingerprint;

function hop(lab: string, a: string, b: string) {
  const j = just(THM, a, b, hyp);
  console.log(lab, '=>', j ?? 'FAIL');
  return !!j;
}

// From after unfold
const U = ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),';

// Goal before nsiin: i nPu, Cpo_u, rOn_u, InPs, i On, IsCpo, Cpo_s, rOn_s, Rcpo
const G = ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),';

// Try building U -> G
let cur = U;
const steps: string[] = [U];
function go(lab: string, next: string) {
  if (!hop(lab, cur, next)) throw new Error(lab);
  cur = next;
  steps.push(next);
}

try {
  // Move unfold Cpo,rOn left next to i nPu (already is), then move block i nPu+Cpo_u+rOn_u...
  // First: swap i On left past unfold rOn? Currently: ..., i nPu, Cpo_u, rOn_u, i On, Rcpo
  // Block move Cpo_u left past i nPu to before it? That would be Cpo_u, i nPu - wrong order for fold.

  // Move i nPu to front first while keeping Cpo_s with IsCpo
  // U: InPs, IsCpo, Cpo_s, rOn_s, i nPu, Cpo_u, rOn_u, i On, Rcpo
  go('block Cpo_s past i nPu right', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Cpo(r),r \\On,i \\On,Rcpo(i;r),');
  // Now: InPs, IsCpo, i nPu, Cpo_s, rOn_s, Cpo_u, rOn_u, i On, Rcpo — messy

} catch (e) {
  console.log('stopped', (e as Error).message);
}

console.log('\n--- alt from U ---');
// Alt: block unfold Cpo past iOn first (known OK)
hop(
  'A block Cu past iOn',
  U,
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),'
);
const A = ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),';

// Move i nPu left past Cpo_s block via block move of Cpo_s right
hop(
  'B Cs past nPu',
  A,
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),'
);
const B = ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),';

// Try i nPu past IsCpo via rule with Cpo context: IsCpo, i nPu, Cpo -> IsCpo, Cpo, i nPu (doesn't move past IsCpo)
hop(
  'C nPu past IsCpo',
  B,
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),'
);

// Try IsCpo,Cpo,rOn as block past i nPu leftward? i.e. i nPu moves right past the triple
hop(
  'D block IsCpo+Cs past nPu? (= nPu left past triple the other way)',
  B,
  ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),'
);

// From A: IsCpo past Cs first
hop(
  'E IsCpo past Cs',
  A,
  ',\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),'
);
const E = ',\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),';

// From E: move i nPu,i On past IsCpo as block?
hop(
  'F nPu+iOn past IsCpo',
  E,
  ',\\In \\Ps i,Cpo(r),r \\On,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),'
);

// From E: i On past i nPu first, then IsCpo past i On
hop(
  'G iOn past nPu',
  E,
  ',\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\On,i \\nPu,Cpo(r),r \\On,Rcpo(i;r),'
);
const G2 = ',\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\On,i \\nPu,Cpo(r),r \\On,Rcpo(i;r),';
hop(
  'H IsCpo past iOn',
  G2,
  ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),'
);

// From F if it works — then InPs past Cs, etc.
const F = ',\\In \\Ps i,Cpo(r),r \\On,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),';
hop(
  'I InPs past Cs',
  F,
  ',Cpo(r),r \\On,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),'
);
hop(
  'J InPs past nPu (from F)',
  F,
  ',\\In \\Ps i,Cpo(r),r \\On,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),'
); // nonsense duplicate

hop(
  'K InPs past Cs from F',
  F,
  ',Cpo(r),r \\On,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),'
);
const K = ',Cpo(r),r \\On,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),';
hop(
  'L InPs past nPu',
  K,
  ',Cpo(r),r \\On,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),'
);

// Also probe: can we do IsCpo with i nPu using theorems-of-node-null?
hop(
  'M bare IsCpo nPu swap',
  ',IsCpo(i;r),i \\nPu,',
  ',i \\nPu,IsCpo(i;r),'
);
hop(
  'N InPs IsCpo nPu',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,',
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),'
);
hop(
  'O IsCpo nPu Cpo (rcpo-10)',
  ',IsCpo(i;r),i \\nPu,Cpo(r),',
  ',IsCpo(i;r),Cpo(r),i \\nPu,'
);
hop(
  'P IsCpo nPu Cpo rOn',
  ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,'
);
