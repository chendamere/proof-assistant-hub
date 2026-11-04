import { just } from './ch26-lab';

function hop(label: string, a: string, b: string) {
  console.log(`${label}: ${just(38, a, b, null) ?? 'FAIL'}`);
}

console.log('=== Cpo/Pu swap ===');
hop('r Pu Cpo swap', ',r_1 \\Pu, Cpo(r_1),', ',Cpo(r_1), r_1 \\Pu,');
hop('with Oc after', 
  ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,',
  ',Cpo(r_1), r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,'
);
// create Oc AFTER moving Pu next to where Oc will be
hop('create after reorder',
  ',Cpo(r_1), r_1 \\Pu,',
  ',Cpo(r_1), r_1 \\Pu, r_1 \\Oc n_1, n_1 \\Os,'
);

console.log('\n=== alternate 11->12 order ===');
const p = [
  ',r_1 \\Pu, Cpo(r_1),',
  ',Cpo(r_1), r_1 \\Pu,', // swap first
  ',Cpo(r_1), r_1 \\Pu, r_1 \\Oc n_1, n_1 \\Os,',
  ',Cpo(r_1), r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Op, n_1 \\Os,',
  ',Cpo(r_1), r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,',
  ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\Pu, n_1 \\On, n_1 \\Os,',
  ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,',
];
for (let i = 0; i < p.length - 1; i++) hop(`${i}->${i + 1}`, p[i]!, p[i + 1]!);
