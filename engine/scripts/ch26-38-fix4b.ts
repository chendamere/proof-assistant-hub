import { just, fingerprint, ensure } from './ch26-lab';

function hop(a: string, b: string) {
  const j = just(38, a, b, null);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
const fp = fingerprint;

const cur =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Pu,r_1 \\Oc n_1,n_1 \\On,Cpo(r_2),r_2 \\Pu,r_2 \\Oc n_2,n_2 \\On,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';
const tgt =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,r_2 \\Pu,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';

console.log('direct', hop(cur, tgt));
console.log('mini swap r1', hop(',Cpo(r_1),r_1 \\Pu,', ',r_1 \\Pu,Cpo(r_1),'));
console.log('mini swap r2', hop(',Cpo(r_2),r_2 \\Pu,', ',r_2 \\Pu,Cpo(r_2),'));
console.log(
  'swap only r1 in full',
  hop(
    cur,
    ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,Cpo(r_2),r_2 \\Pu,r_2 \\Oc n_2,n_2 \\On,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,'
  )
);
console.log(
  'then r2',
  hop(
    ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,Cpo(r_2),r_2 \\Pu,r_2 \\Oc n_2,n_2 \\On,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,',
    tgt
  )
);

// Also: insert r Pu BEFORE Cpo during ops5rev instead of after Cpo
// ops5rev inserts r Pu before Oc; if Cpo is before Oc, result is Cpo, r Pu, Oc
// Better: move Cpo after Oc first (f6), then ops5rev puts r Pu before Oc with Cpo after
console.log('\nf6 then ops5 style:');
console.log(
  'f6',
  hop(
    ',Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,n_1 \\Pu,',
    ',r_1 \\Oc n_1,Cpo(r_1),n_1 \\On,n_1 \\Pu,'
  )
);
console.log(
  'bubble after f6',
  hop(
    ',r_1 \\Oc n_1,Cpo(r_1),n_1 \\On,n_1 \\Pu,',
    ',r_1 \\Oc n_1,Cpo(r_1),n_1 \\Pu,n_1 \\On,'
  )
);
console.log(
  'ops5 with Cpo between Oc and nPu?',
  hop(
    ',r_1 \\Oc n_1,Cpo(r_1),n_1 \\Pu,n_1 \\On,',
    ',r_1 \\Pu,r_1 \\Oc n_1,Cpo(r_1),n_1 \\On,'
  )
);
console.log(
  'ops5 need adj Oc,nPu',
  hop(
    ',r_1 \\Oc n_1,n_1 \\Pu,Cpo(r_1),n_1 \\On,',
    ',r_1 \\Pu,r_1 \\Oc n_1,Cpo(r_1),n_1 \\On,'
  )
);
