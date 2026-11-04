import { just, hypFor, fingerprint as fp } from './ch27-lab';
import fs from 'fs';

const hyp = hypFor(65);
const hop = (a: string, b: string) => just(65, a, b, hyp);

const cur = ',i \\nPu, IsCpo(i;r), \\In \\Pn i, &Fam(r), Rcpo(i;r),';
console.log('IsCpo/InPn', hop(cur, ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'));
console.log('InPn/IsCpo reverse', hop(',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', cur));
console.log(
  'hyp from cur?',
  hop(cur, ',i \\nPu, IsCpo(i;r), \\In \\Pn i, Rcpo(i;r), &Fam(r),')
);
console.log(
  'move InPn left past IsCpo',
  hop(cur, ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),')
);
console.log(
  'IsCpo past InPn alone with nPu',
  hop(',i \\nPu, IsCpo(i;r), \\In \\Pn i,', ',i \\nPu, \\In \\Pn i, IsCpo(i;r),')
);
console.log(
  'IsCpo past InPn bare',
  hop(',IsCpo(i;r), \\In \\Pn i,', ',\\In \\Pn i, IsCpo(i;r),')
);
console.log(
  'IsCpo past InPn +Fam',
  hop(',IsCpo(i;r), \\In \\Pn i, &Fam(r),', ',\\In \\Pn i, IsCpo(i;r), &Fam(r),')
);
console.log(
  'IsCpo past InPn +Fam Rcpo',
  hop(
    ',IsCpo(i;r), \\In \\Pn i, &Fam(r), Rcpo(i;r),',
    ',\\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'
  )
);

// Alternative: hyp with IsCpo before In Pn? No.
// Move Fam,Rcpo left to IsCpo before In?
console.log(
  'Fam past InPn left',
  hop(cur, ',i \\nPu, IsCpo(i;r), &Fam(r), \\In \\Pn i, Rcpo(i;r),')
);
console.log(
  'hyp IsCpo Fam Rcpo with In after',
  hop(
    ',i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r), \\In \\Pn i,',
    ',i \\nPu, IsCpo(i;r), Rcpo(i;r), &Fam(r), \\In \\Pn i,'
  )
);

// From earlier successful hyp forms - use nPu, In Pn, IsCpo, Fam, Rcpo
// Get there by: from IsCpo, nPu, In Pn, Fam, Rcpo we had nPu/IsCpo → i nPu, IsCpo, In Pn, Fam, Rcpo
// Instead from IsCpo, nPu, In Pn: first InPn past IsCpo after nPu swap differently

// From: IsCpo, nPu, In Pn, Fam, Rcpo (before nPu/IsCpo step)
console.log('\n-- alt from before nPu/IsCpo --');
const alt = ',IsCpo(i;r), i \\nPu, \\In \\Pn i, &Fam(r), Rcpo(i;r),';
console.log('In past IsCpo first', hop(alt, ',i \\nPu, IsCpo(i;r), \\In \\Pn i, &Fam(r), Rcpo(i;r),')); // same
console.log(
  'InPn past IsCpo with nPu after IsCpo',
  hop(alt, ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),')
); // big jump
console.log(
  'step: InPn past IsCpo keeping nPu',
  hop(alt, ',i \\nPu, IsCpo(i;r), \\In \\Pn i, &Fam(r), Rcpo(i;r),')
);

// From IsCpo, In Pn, nPu, Fam, Rcpo (after IsCpo/InPn, before InPn/nPu)
const mid = ',IsCpo(i;r), \\In \\Pn i, i \\nPu, &Fam(r), Rcpo(i;r),';
console.log('from mid IsCpo past In to get In, IsCpo, nPu', hop(mid, ',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),'));
console.log('then park nPu', hop(',\\In \\Pn i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', ',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),'));
console.log('then nPu front', hop(',\\In \\Pn i, i \\nPu, IsCpo(i;r), &Fam(r), Rcpo(i;r),', ',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),'));
console.log('hyp', hop(',i \\nPu, \\In \\Pn i, IsCpo(i;r), &Fam(r), Rcpo(i;r),', ',i \\nPu, \\In \\Pn i, IsCpo(i;r), Rcpo(i;r), &Fam(r),'));
