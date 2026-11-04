import { just } from './ch26-lab';

function hop(label: string, a: string, b: string) {
  console.log(`${label}: ${just(38, a, b, null) ?? 'FAIL'}`);
}

console.log('=== ops5 with trailing On Os ===');
hop('ops5 keep On Os after', 
  ',r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,',
  ',r_1 \\Oc n_1, n_1 \\Pu, n_1 \\On, n_1 \\Os,'
);
hop('then bubble',
  ',r_1 \\Oc n_1, n_1 \\Pu, n_1 \\On, n_1 \\Os,',
  ',r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,'
);

console.log('\n=== full 11->12 one side ===');
const path = [
  ',r_1 \\Pu, Cpo(r_1),',
  ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\Os,', // create-copy
  ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Op, n_1 \\Os,', // create-next
  ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,', // drop Op
  ',Cpo(r_1), r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,', // reorder Cpo past? or Pu next to Oc
  ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\Pu, n_1 \\On, n_1 \\Os,', // ops5
  ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,', // bubble
];
// Fix step 4: need Pu adjacent to Oc - Cpo may be between
hop('reorder Pu next to Oc',
  ',r_1 \\Pu, Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,',
  ',Cpo(r_1), r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,'
);
hop('ops5',
  ',Cpo(r_1), r_1 \\Pu, r_1 \\Oc n_1, n_1 \\On, n_1 \\Os,',
  ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\Pu, n_1 \\On, n_1 \\Os,'
);
hop('bubble',
  ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\Pu, n_1 \\On, n_1 \\Os,',
  ',Cpo(r_1), r_1 \\Oc n_1, n_1 \\On, n_1 \\Pu, n_1 \\Os,'
);

for (let i = 0; i < path.length - 1; i++) {
  hop(`${i}->${i + 1}`, path[i]!, path[i + 1]!);
}
