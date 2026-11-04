import { just, ensure, fingerprint, hypFor, checkPath, stepsFor } from './ch27-lab';

const hyp = hypFor(27);
console.log(
  'with Rcpo',
  just(
    27,
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),',
    hyp
  ) ?? 'FAIL'
);

// Use official then steps and insert mids only at fails
const then = stepsFor(27, 'then');
console.log('official then');
for (let i = 0; i < then.length; i++) console.log(i, fingerprint(then[i]!));

// Build repaired: start from then[0]
const path = [
  fingerprint(then[0]!),
  // mid reorder In first
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),',
  // need swap IsCpo - try with Cpo fold first? or drop Rcpo temporarily
  fingerprint(then[1]!),
];
console.log('\npath');
checkPath(27, path.map(ensure), true, hyp);

// Maybe unfold Rcpo first while ordered differently
console.log(
  'unfold from mid',
  just(
    27,
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),',
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),',
    hyp
  ) ?? 'FAIL'
);
console.log(
  'then swap IsCpo with Cpo present',
  just(
    27,
    ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
    hyp
  ) ?? 'FAIL'
);
console.log(
  'rcpo-10',
  just(
    27,
    ',IsCpo(i;r),i \\nPu,Cpo(r),',
    ',IsCpo(i;r),Cpo(r),i \\nPu,'
  ) ?? 'FAIL'
);
