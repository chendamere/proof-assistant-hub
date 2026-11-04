import { just, hypFor, fingerprint as fp, stepsFor, checkPath } from './ch27-lab';
import * as fs from 'fs';

const hyp = hypFor(81, 1);
const allSteps = stepsFor(81, 'then', 1).map(fp);
const L = allSteps[49]!;
const R = allSteps[50]!;
const path = [L];
function go(n: string, next: string) {
  const j = just(81, path[path.length - 1]!, fp(next), hyp);
  console.log(n, j ?? 'FAIL');
  if (!j) return false;
  path.push(fp(next));
  return true;
}

// Load from partial JSON if valid
const partial = JSON.parse(fs.readFileSync('engine/scripts/ch27-81-then1-f49-partial.json', 'utf8'));
for (let i = 1; i < partial.path.length; i++) {
  const j = just(81, path[path.length - 1]!, partial.path[i], hyp);
  if (!j) {
    console.log('partial replay fail at', i, j);
    break;
  }
  path.push(partial.path[i]);
}
console.log('replayed', path.length);

go('Pc past Is left',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
go('In past Is',
  ',r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');

// From after Pc left past In without Pc past Is:
// cur: Is|Pc|In|Is10|...
go('alt In past Is with Pc between — no');
go('Is past Pc',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');

console.log('len', path.length);
console.log('cur', path[path.length - 1]);
console.log('R  ', R);

// Probe from known cur
const cur = ',IsCpo(i;r),r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,';
console.log('Pc past Is', just(81, cur, ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,', hyp));
console.log('Is past Pc', just(81, cur, ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,', hyp));
console.log('bare Is|Pc|In → Pc|Is|In', just(81, ',IsCpo(i;r),r_1 \\Pc r_10,\\In \\Pn i,', ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,', hyp));
console.log('bare Is|Pc → Pc|Is', just(81, ',IsCpo(i;r),r_1 \\Pc r_10,', ',r_1 \\Pc r_10,IsCpo(i;r),', hyp));
