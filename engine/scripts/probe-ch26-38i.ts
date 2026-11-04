import { just, stepsFor, fingerprint } from './ch26-lab';

function hop(label: string, a: string, b: string) {
  console.log(`${label}: ${just(38, a, b, null) ?? 'FAIL'}`);
}

console.log('=== null-62 Pe ===');
hop('62 exact', ',i \\Pu, j \\Pu,', ',i \\Pu, i \\Pe j,');
hop('62 keep both Pu?', ',i \\Pu, j \\Pu,', ',i \\Pu, j \\Pu, i \\Pe j,');
hop('62 in context', 
  ',n_1 \\Pu, n_2 \\Pu, n_1 \\Os, n_2 \\Os,',
  ',n_1 \\Pu, n_2 \\Pu, n_1 \\Pe n_2, n_1 \\Os, n_2 \\Os,'
);
hop('62 lose n2 Pu',
  ',n_1 \\Pu, n_2 \\Pu, n_1 \\Os, n_2 \\Os,',
  ',n_1 \\Pu, n_1 \\Pe n_2, n_1 \\Os, n_2 \\Os,'
);

console.log('\n=== 18->19 actual ===');
{
  const L = stepsFor(38, 'base')[18]!;
  const R = stepsFor(38, 'base')[19]!;
  console.log('L', fingerprint(L));
  console.log('R', fingerprint(R));
  hop('direct', L, R);
  // mid: apply 62 in place - if it drops n2 Pu we'd need to restore
}

console.log('\n=== create-copy in context ===');
hop('add Oc Os to expr', ',r_1 \\Pu, Cpo(r_1),', ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\Os,');
hop('add On Op', ',r_1 \\Oc n_1, n_1 \\Os,', ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Op, n_1 \\Os,');
hop('drop Op', ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Op, n_1 \\Os,', ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,'); // release-prev?
hop('transfer Pu', ',r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,', ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,');

console.log('\n=== full one-side 11->12 path ===');
const s0 = ',r_1 \\Pu, Cpo(r_1),';
const s1 = ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\Os,';
const s2 = ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Op, n_1 \\Os,';
const s3 = ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,';
const s4 = ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,';
hop('0->1 create-copy', s0, s1);
hop('1->2 create-next', s1, s2);
hop('2->3 drop Op', s2, s3);
hop('3->4 transfer Pu', s3, s4);

// create-copy might need empty left matching - try with just() ensuring
hop('create-copy raw', ',', ',r_1 \\Oc n_1, n_1 \\Os,');
hop('create-next raw', ',', ',n_1 \\On, n_1 \\Op,');
