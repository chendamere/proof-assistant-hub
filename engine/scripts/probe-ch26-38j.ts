import { just, stepsFor, fingerprint } from './ch26-lab';

function hop(label: string, a: string, b: string) {
  console.log(`${label}: ${just(38, a, b, null) ?? 'FAIL'}`);
}

console.log('=== transfer Pu with adjacency ===');
hop('adj', ',r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,', ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,');
hop('with Cpo between - fail expected', ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,', ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,');
hop('reorder Cpo first', ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,', ',Cpo(r_1), r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,');
hop('then transfer', ',Cpo(r_1), r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,', ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,');
// On between Oc and need Pu on n1 - ops5 puts j0 Pu right after Oc
hop('ops5 result order', ',r_1 \\Pu, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\Pu,');
hop('then move Pu past On', ',r_1 \\Oc n_1, n_1 \\Pu, n_1 \\On, n_1 \\Os,', ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,');

console.log('\n=== Pe via duplex Pu ===');
hop('dup n2 Pu', ',n_1 \\Pu, n_2 \\Pu, n_1 \\Os, n_2 \\Os,', ',n_1 \\Pu, n_2 \\Pu, n_2 \\Pu, n_1 \\Os, n_2 \\Os,');
hop('62 after dup', ',n_1 \\Pu, n_2 \\Pu, n_2 \\Pu, n_1 \\Os, n_2 \\Os,', ',n_1 \\Pu, n_1 \\Pe n_2, n_2 \\Pu, n_1 \\Os, n_2 \\Os,');
hop('reorder Pe', ',n_1 \\Pu, n_1 \\Pe n_2, n_2 \\Pu, n_1 \\Os, n_2 \\Os,', ',n_1 \\Pu, n_2 \\Pu, n_1 \\Pe n_2, n_1 \\Os, n_2 \\Os,');

console.log('\n=== nPc transfer dual of 202 ===');
hop('need dual', ',r_1 \\nPc r_2, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\nPc r_2,');
// via 197 + ??? 
hop('nPc to nPs with Pu', ',r_1 \\Pu, r_2 \\Pu, r_1 \\nPc r_2, r_1 \\Oc n_1,', ',r_1 \\Pu, r_2 \\Pu, r_1 \\nPs r_2, r_1 \\Oc n_1,');
// still need nPs transfer along left Oc - FAIL earlier
// via Pc: convert nPc->Pc? impossible
// Add dual as derived: test if we can use connectivity-202 pattern programmatically

console.log('\n=== reverse nPc: n1 nPc r2 -> r1 nPc r2 ===');
hop('rev dual', ',r_1 \\Oc n_1, n_1 \\nPc r_2,', ',r_1 \\nPc r_2, r_1 \\Oc n_1,');
hop('202 rev Pc', ',r_1 \\Oc n_1, n_1 \\Pc r_2,', ',r_1 \\Pc r_2, r_1 \\Oc n_1,');

console.log('\n=== 22->23 classify ===');
{
  const L = stepsFor(38, 'base')[22]!;
  const R = stepsFor(38, 'base')[23]!;
  console.log('L', fingerprint(L));
  console.log('R', fingerprint(R));
  // -A n1 nPc r2, n1 nPs r2; +B r1 nPc r2
  // path: transfer nPc back, drop nPs
  hop('drop nPs first', L, fingerprint(L).replace(',n_1 \\nPs r_2', ''));
}
