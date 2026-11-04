import { just, ensure, fingerprint } from './ch26-lab';

console.log(
  'f6 fwd',
  just(38, ',Cpo(r_1),r_1 \\Oc n_1,', ',r_1 \\Oc n_1,Cpo(r_1),') ?? 'FAIL'
);
console.log(
  'f6 rev',
  just(38, ',r_1 \\Oc n_1,Cpo(r_1),', ',Cpo(r_1),r_1 \\Oc n_1,') ?? 'FAIL'
);

const cur =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Oc n_1,Cpo(r_1),n_1 \\On,n_1 \\Pu,n_1 \\Os,r_2 \\Oc n_2,Cpo(r_2),n_2 \\On,n_2 \\Pu,n_2 \\Os,';
const mid =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,n_1 \\Pu,n_1 \\Os,r_2 \\Oc n_2,Cpo(r_2),n_2 \\On,n_2 \\Pu,n_2 \\Os,';
const R =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,n_1 \\Pu,n_1 \\Os,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,n_2 \\Pu,n_2 \\Os,';

console.log('cur->mid', just(38, cur, mid) ?? 'FAIL');
console.log('mid->R', just(38, mid, R) ?? 'FAIL');

// Load path11 and append final reorders
import fs from 'fs';
const path = JSON.parse(fs.readFileSync('out/ch26-38-path11.json', 'utf8')) as string[];
console.log('path11 n', path.length, 'last', fingerprint(path[path.length - 1]!));
console.log('last==cur', fingerprint(path[path.length - 1]!) === fingerprint(cur));

const full = [...path];
if (fingerprint(full[full.length - 1]!) !== fingerprint(mid)) full.push(mid);
if (fingerprint(full[full.length - 1]!) !== fingerprint(R)) full.push(R);

let ok = true;
for (let i = 0; i < full.length - 1; i++) {
  const j = just(38, full[i]!, full[i + 1]!);
  if (!j) {
    console.log('BREAK', i, fingerprint(full[i]!).slice(0, 60), '->', fingerprint(full[i + 1]!).slice(0, 60));
    ok = false;
    break;
  }
}
console.log(ok ? 'FULL PATH OK n=' + full.length : 'failed');
if (ok) fs.writeFileSync('out/ch26-38-path11-full.json', JSON.stringify(full.map(fingerprint), null, 2));
