import { just, hypFor, fingerprint } from './ch27-lab.ts';
const THM = 55;
const hyp = hypFor(THM, 0);
const fp = fingerprint;

const probes: Array<[string, string, string]> = [
  [
    'nPu past IsCpo after nsiin',
    ',Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
    ',Cpo(r),r \\On,i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'from12 block nPu past Cu',
    ',Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
    ',Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  ],
  [
    'then nsiin',
    ',Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
    ',Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  ],
  [
    'then nPu left past RuCu',
    ',Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
    ',Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'then nPu past IsCpo',
    ',Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
    ',Cpo(r),r \\On,i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'hyp with nPu after InPn',
    ',Cpo(r),r \\On,i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
    ',Cpo(r),r \\On,i \\On,\\In \\Pn i,i \\nPu,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  ],
  // skip IsCpo/nPu: from step11 go InPs past Cs, nsiin, then block nPu left past RuCu only to after IsCpo... still need past IsCpo
  // From H: move Cs past iOn left? 
  [
    'H Cs past iOn left',
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
    ',\\In \\Ps i,i \\On,Cpo(r),r \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  ],
  [
    'bare with iOn prefix',
    ',i \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,',
    ',i \\On,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'bare IsCpo nPu Cpo rOn',
    ',IsCpo(i;r),i \\nPu,Cpo(r),r \\On,',
    ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'with InPs iOn prefix',
    ',\\In \\Ps i,i \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,',
    ',\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,',
  ],
  [
    'with InPn prefix',
    ',\\In \\Pn i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,',
    ',\\In \\Pn i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,',
  ],
];

for (const [lab, a, b] of probes) {
  console.log(lab, '=>', just(THM, a, b, hyp) ?? 'FAIL');
}
