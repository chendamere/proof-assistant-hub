import { just, hypFor, fingerprint as fp, stepsFor, checkPath } from './ch27-lab';
import * as fs from 'fs';

const hyp = hypFor(81, 1);
const L = fp(stepsFor(81, 'then', 1)[49]!);
const R = fp(stepsFor(81, 'then', 1)[50]!);
const path = JSON.parse(fs.readFileSync('engine/scripts/ch27-81-then1-f49-partial.json', 'utf8')).path as string[];
// Replay to ensure valid, then continue from Pc|Is|In state
const p = [L];
function go(n: string, next: string) {
  const j = just(81, p[p.length - 1]!, fp(next), hyp);
  console.log(n, j ?? 'FAIL');
  if (!j) return false;
  p.push(fp(next));
  return true;
}
for (let i = 1; i < path.length; i++) {
  const j = just(81, p[p.length - 1]!, path[i]!, hyp);
  if (!j) {
    console.log('replay fail', i);
    break;
  }
  p.push(path[i]!);
}
console.log('at', p.length, p[p.length - 1]);

// Expect: Is|Pc|In|Is10|... then we did Pc past Is → need that step
if (!p[p.length - 1]!.includes('r_1 \\Pc r_10,IsCpo(i;r)')) {
  go('Pc past Is',
    ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
}

go('Is10 past iOn',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,i \\On,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
go('Is10 past iOn|Cpo|rOn|Rcpos leap to before Os',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),IsCpo(i;r_10),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
go('Is10 to end area',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),IsCpo(i;r_10),i \\nPu,r_10 \\nPc r,');
go('In past Is after Is10 parked',
  ',r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),IsCpo(i;r_10),i \\nPu,r_10 \\nPc r,');

fs.writeFileSync('engine/scripts/ch27-81-then1-f49-partial.json', JSON.stringify({ path: p, R }, null, 2));
console.log('saved', p.length);
