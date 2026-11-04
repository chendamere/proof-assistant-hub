import { just, hypFor, checkPath, fingerprint as fp } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);

// Goal: recover fold-ready state like line 439, then fold, then get to final with Rcpo(j),Rcpo(i)
// Current start has Rcpo(j),Rcpo(i). Line 439 has Rcpo(i),Rcpo(j).

const tests: Array<[string, string, string]> = [
  // Can we reverse hyp? (In Pn with Rcpo(j),Rcpo(i) -> Rcpo(i),Rcpo(j))
  [
    'rev hyp',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ],
  // Forward hyp still works?
  [
    'fwd hyp',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  // From start, walk back along 460->439 reverse with Rcpo(j),Rcpo(i), then see if we can get IsCpo next to IsCpo(i) AND Rcpo(i) at iOn
  // Reverse of 446<-445<-... with current Rcpo order
  [
    'r446-like: InPs to before iOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'r446a step',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'r446b',
    ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'r446c',
    ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),\\In \\Ps i,r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'r446d',
    ',IsCpo(i;r),i \\nPu,Cpo(r),\\In \\Ps i,r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  // now like 446 with Rcpo(j),Rcpo(i): move IsCpo left of iOn (445)
  [
    'r445',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'r444',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'r443',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  // Try move Rcpo(i) to iOn while IsCpo is left (at 444 state)
  [
    'mRcpo at 444: Rcpo(j) left InPs?',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  [
    'fold if Rcpo(i) at iOn and junk left of rOn',
    // Want: IsCpo(i), IsCpo(j), i nPu, Cpo, r On, i On, Rcpo(i), Rcpo(j)  — need unswap
    'SKIP',
    'SKIP',
  ],
];

for (const [lab, a, b] of tests) {
  if (a === 'SKIP') continue;
  console.log(lab, just(T, a, b, hyp) ?? 'FAIL');
}

// Critical: from 444-like with Rcpo(j) moved past iOn leaving Rcpo(i):
const p = [
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,Cpo(r),\\In \\Ps i,r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),i \\On,Rcpo(i;r),',
];
console.log('\\npath to Rcpo(i) at iOn:');
checkPath(T, p, true, hyp);

// Can we fold from last if InPs and IsCpo are between rOn and iOn? NO.
// Move InPs+IsCpo left of Cpo block entirely
const more: Array<[string, string, string]> = [
  [
    'IsCpo past rOn with InPs after',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,Cpo(r),IsCpo(j;r),r \\On,\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'IsCpo past rOn with InPs before IsCpo (442-ish reverse)',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,\\In \\Ps i,Rcpo(j;r),i \\On,Rcpo(i;r),',
  ],
  // Get to 442 state with wrong Rcpo: IsCpo(i),IsCpo(j),InPs,Cpo,rOn,iOn,Rcpo(j),Rcpo(i)
  [
    'to442-ish from r444 by moving IsCpo left of Cpo via InPs bubble',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
];
for (const [lab, a, b] of more) console.log(lab, just(T, a, b, hyp) ?? 'FAIL');
