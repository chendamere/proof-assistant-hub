import { just, hypFor, fingerprint } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 0);
const fp = fingerprint;

const path = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // mids for start reorder (known)
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  // unfold
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  // block unfold Cpo past iOn
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // block stmt Cpo past i nPu
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // i nPu past IsCpo
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // i nPu past InPs
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // IsCpo past stmt Cpo block
  ',i \\nPu,\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // IsCpo past iOn
  ',i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // InPs past stmt Cpo block
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // nsiin
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // hyp
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // rev nsiin
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // IsCpo left past iOn
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  // InPs,IsCpo left past Cpo block then past to front of i nPu... 
  // first swap InPs with IsCpo? already InPs before IsCpo
  // move InPs+IsCpo left as: IsCpo past Cpo? currently InPs,IsCpo after Cpo,rOn
  // block: move Cpo,rOn right past InPs,IsCpo? or move pair left past i nPu wait
  // Want: InPs, IsCpo, i nPu, Cpo, r On, i On, Rcpo, Cpo, r On
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  // move InPs,IsCpo before i nPu
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  // fold
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),Cpo(r),r \\On,',
  // final mids
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Rcpo(i;r),Cpo(r),r \\On,',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),Cpo(r),r \\On,',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),Cpo(r),r \\On,',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
];

let fails = 0;
for (let i = 0; i < path.length - 1; i++) {
  const j = just(THM, path[i]!, path[i + 1]!, hyp);
  if (!j) {
    fails++;
    console.log(`FAIL ${i}->${i + 1}`);
    console.log(' L', fp(path[i]!));
    console.log(' R', fp(path[i + 1]!));
  } else {
    console.log(`ok ${i}->${i + 1}: ${j}`);
  }
}
console.log(fails === 0 ? 'ALL OK' : `fails=${fails}`);
if (fails === 0) {
  console.log('\n--- TeX ---');
  for (const s of path) {
    console.log(`\\Rq, ${fp(s).replace(/^,/, '').replace(/,$/, '')}, \\\\`);
  }
}
