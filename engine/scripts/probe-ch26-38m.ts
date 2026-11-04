import { just, stepsFor, fingerprint, ensure } from './ch26-lab';

function hop(label: string, a: string, b: string) {
  console.log(`${label}: ${just(38, a, b, null) ?? 'FAIL'}`);
}

const L = stepsFor(38, 'base')[11]!;
console.log('L', fingerprint(L));

hop('tiny swap', ',r_1 \\Pu, Cpo(r_1),', ',Cpo(r_1), r_1 \\Pu,');
hop('with nPc before', ',r_1 \\nPc r_2, r_1 \\Pu, Cpo(r_1),', ',r_1 \\nPc r_2, Cpo(r_1), r_1 \\Pu,');
hop('full L swap only r1', 
  L,
  L.replace('r_1 \\Pu, Cpo(r_1)', 'Cpo(r_1), r_1 \\Pu')
);

// try create-copy BEFORE swapping
hop('create on L first',
  ',r_1 \\nPc r_2, r_1 \\Pu, Cpo(r_1), r_2 \\Pu, Cpo(r_2),',
  ',r_1 \\nPc r_2, r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\Os, r_2 \\Pu, Cpo(r_2),'
);

// path: create copy while Pu before Cpo, then use f-cpo-6 to move Cpo past Oc?
hop('f6', ',Cpo(r_1), r_1 \\Oc n_1,', ',r_1 \\Oc n_1, Cpo(r_1),');
hop('after create, move Cpo after Oc via f6 style',
  ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\Os,',
  ',r_1 \\Pu, r_1 \\Oc n_1, Cpo(r_1), n_1 \\Os,'
);
hop('ops5 after',
  ',r_1 \\Pu, r_1 \\Oc n_1, Cpo(r_1), n_1 \\Os,',
  ',r_1 \\Oc n_1, n_1 \\Pu, Cpo(r_1), n_1 \\Os,'
);
