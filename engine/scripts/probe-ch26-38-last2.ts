import { just, stepsFor, fingerprint, ensure } from './ch26-lab';

function hop(label: string, a: string, b: string) {
  console.log(`${label}: ${just(38, a, b, null) ?? 'FAIL'}`);
}

// Current failing edges after mid insertion - reload steps from induction-display
const steps = stepsFor(38, 'base');
console.log('n', steps.length);
for (let i = 0; i < steps.length - 1; i++) {
  const j = just(38, steps[i]!, steps[i + 1]!, null);
  if (!j) {
    console.log('\nFAIL', i);
    console.log('L', fingerprint(steps[i]!));
    console.log('R', fingerprint(steps[i + 1]!));
  }
}

console.log('\n=== 46 Cpo without r2 Pu ===');
// Can we add r2 Pu from Cpo? 
hop('cpo gives nPu', ',Cpo(r_2),', ',Cpo(r_2), r_2 \\nPu,');
// add r2 Pu via temp?
hop('null0', ',r_2 \\Pu,', ',\\Ot m, r_2 \\Pe m, m \\Os,');
// From r20 Pu and r2 Pc r20 - transfer Pu along Pc?
hop('Pu along Pc?', ',r_20 \\Pu, r_2 \\Pc r_20,', ',r_2 \\Pu, r_2 \\Pc r_20,');
hop('Pu along Pc 202-style', ',r_2 \\Pc r_20, r_20 \\Pu,', ',r_2 \\Pc r_20, r_2 \\Pu,');

// connectivity with one Pu?
hop('193 Pc from Ps', ',r_2 \\Ps r_20,', ',\\sim, r_2 \\Pc r_20,');
hop('193 rev', ',\\sim, r_2 \\Pc r_20,', ',r_2 \\Ps r_20,');

// f5 with only one side having Ps via 196 on r1 only, then?
hop('f5 only r1 chain',
  ',r_1 \\Pu, r_10 \\Pu, r_1 \\Ps r_10, Cpo(r_1), Cpo(r_2),',
  ',r_1 \\Pu, r_10 \\Pu, r_1 \\Ps r_10, Cpo(r_10), Cpo(r_2),'
);

console.log('\n=== 23 final reorder ===');
// After ops5rev both sides, what's cur vs R?
const L23 = `,r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,n_1 \\Pu,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,n_2 \\Pu,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,`;
// After bubble+ops5rev for both:
const mid =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,r_2 \\Pu,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';
const R23 =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,r_2 \\Pu,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';
hop('mid==R?', mid, R23);
console.log('fp equal', fingerprint(mid) === fingerprint(R23));
