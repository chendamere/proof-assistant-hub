import { just } from './ch26-lab';

const base =
  'r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,';
const tail =
  'Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,n_2 \\Pu,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';

function j(a: string, b: string) {
  return just(38, ',' + a + ',', ',' + b + ',', null);
}

// After bubble Pu before On
const s0 = base + 'Cpo(r_1),r_1 \\Oc n_1,n_1 \\Pu,n_1 \\On,' + tail;
const trials: [string, string][] = [
  ['Cpo past Oc', base + 'r_1 \\Oc n_1,Cpo(r_1),n_1 \\Pu,n_1 \\On,' + tail],
  ['Cpo past Pu', base + 'r_1 \\Oc n_1,n_1 \\Pu,Cpo(r_1),n_1 \\On,' + tail],
  ['Cpo past On', base + 'r_1 \\Oc n_1,n_1 \\Pu,n_1 \\On,Cpo(r_1),' + tail],
  ['Cpo before nPc', 'r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,Cpo(r_1),r_1 \\nPc r_2,r_1 \\Oc n_1,n_1 \\Pu,n_1 \\On,' + tail],
];
for (const [lab, t] of trials) console.log(lab, j(s0, t));

// From Cpo after Oc: can we ops5?
const s1 = base + 'r_1 \\Oc n_1,Cpo(r_1),n_1 \\Pu,n_1 \\On,' + tail;
// need n Pu adjacent after Oc for ops5 - Cpo is in the way
const s1b = base + 'r_1 \\Oc n_1,n_1 \\Pu,Cpo(r_1),n_1 \\On,' + tail;
console.log('to s1b', j(s0, s1b));
const ops = base + 'r_1 \\Pu,r_1 \\Oc n_1,Cpo(r_1),n_1 \\On,' + tail;
console.log('ops5 from s1b', j(s1b, ops));

// Can Cpo swap with On?
const s2 = base + 'r_1 \\Pu,r_1 \\Oc n_1,n_1 \\On,Cpo(r_1),' + tail;
console.log('Cpo past On after ops', j(ops, s2));
const want = base + 'r_1 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,' + tail;
console.log('Cpo before Oc from ops', j(ops, want));

// Drop Cpo then re-add? fold/unfold
const noCpo = base + 'r_1 \\Oc n_1,n_1 \\Pu,n_1 \\On,' + tail;
console.log('drop Cpo', j(s0, noCpo));
console.log('add Cpo at want pos from noCpo+ops', 'skip');
