import { just, fingerprint as fp } from './ch26-lab';

const L =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Pu,r_1 \\Oc n_1,n_1 \\On,Cpo(r_2),r_2 \\Pu,r_2 \\Oc n_2,n_2 \\On,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';
const R =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,Cpo(r_2),r_2 \\Pu,r_2 \\Oc n_2,n_2 \\On,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';
const R2 =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,r_2 \\Pu,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';

console.log('swap Cpo/Pu r1', just(38, L, R, null));
console.log('full target', just(38, L, R2, null));

// Try place Pu before Cpo directly in ops5rev style
const alt =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,n_2 \\Pu,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';
// from original L of fail 45 - after bubbling n1 Pu before On, do ops5 placing before Cpo
const L0 =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,n_1 \\Pu,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,n_2 \\Pu,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';
const afterBubble =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Oc n_1,n_1 \\Pu,n_1 \\On,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,n_2 \\Pu,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';
const ops5placeBeforeCpo =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,n_2 \\Pu,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';
console.log('bubble', just(38, L0, afterBubble, null));
console.log('ops5 before Cpo', just(38, afterBubble, ops5placeBeforeCpo, null));
console.log('ops5 before Oc only', just(38, afterBubble, L.replace(/n_2 \\Pu/, 'n_2 \\Pu').replace('Cpo(r_1),r_1 \\Pu', 'Cpo(r_1),r_1 \\Pu'), null));
// standard ops5: Oc, n Pu -> r Pu, Oc
const std =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Pu,r_1 \\Oc n_1,n_1 \\On,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,n_2 \\Pu,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';
console.log('std ops5', just(38, afterBubble, std, null));
