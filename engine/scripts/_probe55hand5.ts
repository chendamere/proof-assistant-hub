import { just, hypFor, fingerprint } from './ch27-lab.ts';
const THM = 55;
const hyp = hypFor(THM, 0);
const fp = fingerprint;

const path = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  // A: Cu past iOn
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // Cs past i nPu
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // Cs past i On
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,i \\On,Cpo(r),r \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // Cu left past Cs to after i nPu: block Cu left past Cs? 
  // Currently: InPs, IsCpo, i nPu, i On, Cs, Rs, Cu, Ru, Rcpo
  // Want: InPs, IsCpo, i nPu, Cu, Ru, i On, Cs, Rs, Rcpo
  // First Cu left past Cs: InPs, IsCpo, i nPu, i On, Cu, Ru, Cs, Rs, Rcpo
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,i \\On,Cpo(r),r \\On,Cpo(r),r \\On,Rcpo(i;r),', // same - need Cu past Cs which are identical - noop
];

// The two Cpo pairs are indistinguishable! After A we have:
// InPs, IsCpo, Cs, Rs, i nPu, i On, Cu, Ru, Rcpo
// Block Cs past nPu+iOn: InPs, IsCpo, i nPu, i On, Cs, Rs, Cu, Ru, Rcpo
// Now Cs and Cu are adjacent identical - hyp can use first after IsCpo if we move IsCpo next to them after i On.

// New plan: InPs, i nPu, Cu/Cs, Ru/Rs, i On, IsCpo, Cs/Cu, Rs/Ru, Rcpo - but we only have 2 Cpo pairs total.
// fold needs 1 pair between nPu and iOn; hyp needs 1 pair between IsCpo and Rcpo.
// So: i nPu, Cpo, rOn, InPs, i On, IsCpo, Cpo, rOn, Rcpo  — exactly goal G.

// From A: InPs, IsCpo, Cs, Rs, i nPu, i On, Cu, Ru, Rcpo
// Move Cu left to after i nPu (past i On): InPs, IsCpo, Cs, Rs, i nPu, Cu, Ru, i On, Rcpo — then only 1 Cpo after IsCpo for hyp but Rcpo after i On without Cpo for hyp.

console.log('--- reach goal G from A ---');
const A = ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),';
const goalG = ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),';

// Try stepwise toward G
const tries: Array<[string, string, string]> = [
  ['A to Cs past nPu', A, ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),'],
  ['then Cs past iOn', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,i \\On,Cpo(r),r \\On,Cpo(r),r \\On,Rcpo(i;r),'],
  // From A move i nPu to front with Cs via block Cs left? 
  ['A nPu past Rs left', A, ',\\In \\Ps i,IsCpo(i;r),Cpo(r),i \\nPu,r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),'],
  // From hand4 fail 10: try O instead of P
  [
    'H to O-style',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),Cpo(r),i \\nPu,r \\On,Rcpo(i;r),',
  ],
  [
    'H to IsCpo Cpo nPu rOn',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  ],
  // mid for 21->22: bubble InPs IsCpo past i nPu
  [
    'mid1',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'mid2',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
    ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'mid3',
    ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
    ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'mid4',
    ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  ],
];

for (const [lab, a, b] of tries) {
  console.log(lab, '=>', just(THM, a, b, hyp) ?? 'FAIL');
}

// Fix fail 10: from H, use function-cpo-15 / rcpo-10 to move nPu past Cpo under IsCpo, then continue?
console.log('\n--- from H alternate ---');
const H = ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),';
console.log(
  'O',
  just(
    THM,
    H,
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),Cpo(r),i \\nPu,r \\On,Rcpo(i;r),',
    hyp
  ) ?? 'FAIL'
);
console.log(
  'block nPu past Cu',
  just(
    THM,
    H,
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
    hyp
  ) ?? 'FAIL'
);

// Can i On past IsCpo reverse from H? 
console.log(
  'iOn past IsCpo right',
  just(
    THM,
    H,
    ',\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\On,i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
    hyp
  ) ?? 'FAIL'
);
