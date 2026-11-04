/**
 * Probe adjacency-sensitive ops-rel-6 and 11->12 / Pe paths.
 */
import { just, stepsFor, fingerprint } from './ch26-lab';

function hop(label: string, a: string, b: string) {
  console.log(`${label}: ${just(38, a, b, null) ?? 'FAIL'}`);
}

console.log('=== ops-rel-6 order sensitivity ===');
hop('nPu before Oc', ',r_1 \\nPu, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\nPu,');
hop('Oc before nPu L', ',r_1 \\Oc n_1, r_1 \\nPu,', ',r_1 \\Oc n_1, n_1 \\nPu,');
hop('with Cpo nPu first', ',Cpo(r_1), r_1 \\nPu, r_1 \\Oc n_1, n_1 \\On,', ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\nPu, n_1 \\On,');
hop('with Cpo Oc first', ',Cpo(r_1), r_1 \\Oc n_1, r_1 \\nPu, n_1 \\On,', ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\nPu, n_1 \\On,');

console.log('\n=== ops-rel-5 order ===');
hop('Pu before Oc', ',r_1 \\Pu, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\Pu,');
hop('Oc before Pu', ',r_1 \\Oc n_1, r_1 \\Pu,', ',r_1 \\Oc n_1, n_1 \\Pu,');
hop('rev nPu from copy', ',r_1 \\Oc n_1, n_1 \\Pu,', ',r_1 \\Pu, r_1 \\Oc n_1,');
hop('rev with On between?', ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu,', ',r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On,');
hop('rev adjacent', ',r_1 \\Oc n_1, n_1 \\Pu, n_1 \\On,', ',r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On,');

console.log('\n=== Pe with Oc copies + nPs ===');
hop('nPe via f29 style Oc?', ',n_1 \\nPs r_2, r_1 \\Oc n_1, r_2 \\Oc n_2,', ',n_1 \\nPs r_2, r_1 \\Oc n_1, r_2 \\Oc n_2, n_1 \\nPe n_2,');
hop('Pe via same?', ',n_1 \\nPs r_2, r_1 \\Oc n_1, r_2 \\Oc n_2,', ',n_1 \\nPs r_2, r_1 \\Oc n_1, r_2 \\Oc n_2, n_1 \\Pe n_2,');
hop('Pe both Os Pu', ',n_1 \\Pu, n_2 \\Pu, n_1 \\Os, n_2 \\Os,', ',n_1 \\Pu, n_2 \\Pu, n_1 \\Pe n_2, n_1 \\Os, n_2 \\Os,');
hop('Pe both On Os', ',n_1 \\On, n_2 \\On, n_1 \\Os, n_2 \\Os,', ',n_1 \\On, n_2 \\On, n_1 \\Pe n_2, n_1 \\Os, n_2 \\Os,');
// convert Oc to Od for id-value-equal? same parent needed
hop('Od Pe same parent', ',r_1 \\Od n_1, r_1 \\Od n_2,', ',r_1 \\Od n_1, r_1 \\Od n_2, n_1 \\Pe n_2,');

console.log('\n=== 11->12 via cpo1 Ins expand ===');
hop('cpo1', ',Cpo(r_1), r_1 \\Pu,', ',r_1 \\Od n_1, Ins(n_1;r_1), n_1 \\Os, r_1 \\Pu,');
// Look for create-copy introduction
hop('create copy?', ',r_1 \\Pu,', ',r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,');
hop('create+transfer', ',r_1 \\Pu,', ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,');

// Search axioms for create Oc On Os
import { axioms, definitions } from '../../src/data/axioms';
import { theorems } from '../../src/data/theorems';
import { definitions as defs } from '../../src/data/definitions';

for (const r of [...axioms, ...defs, ...theorems]) {
  const L = r.leftSide ?? '';
  const R = r.rightSide ?? '';
  if (/\\Oc/.test(R) && /\\On/.test(R) && /\\Os/.test(R) && (L + R).length < 140) {
    if (/\\Pu/.test(L) || L.replace(/\s/g, '') === ',Cpo(r),' || /Cpo/.test(L)) {
      console.log(r.id, '\n L', L, '\n R', R);
    }
  }
}

console.log('\n=== 46->47 via Pc->Ps->Cpo ===');
{
  const L = stepsFor(38, 'base')[46]!;
  // L has Pc, need Ps for f5
  hop(
    '196 then f5',
    ',r_1 \\Pu, r_10 \\Pu, r_1 \\Pc r_10, Cpo(r_1),',
    ',r_1 \\Pu, r_10 \\Pu, r_1 \\Ps r_10, Cpo(r_1),'
  );
  hop(
    'f5 after',
    ',r_1 \\Pu, r_10 \\Pu, r_1 \\Ps r_10, Cpo(r_1),',
    ',r_1 \\Pu, r_10 \\Pu, r_1 \\Ps r_10, Cpo(r_10),'
  );
}
