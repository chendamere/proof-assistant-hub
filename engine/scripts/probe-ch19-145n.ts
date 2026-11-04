import { just, ensure, checkPath, stepsFor, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');

function walk(label: string, start: string, steps: string[]): boolean {
  let cur = ensure(start);
  console.log('\n' + label);
  for (let i = 0; i < steps.length; i++) {
    const next = ensure(steps[i]!);
    const j = just(145, cur, next);
    console.log(` ${i}`, j ?? 'FAIL');
    if (!j) return false;
    cur = next;
  }
  return true;
}

function seg(label: string, path: string[]) {
  const f = checkPath(145, path.map(ensure), null, true);
  console.log(label, f < 0 ? 'OK' : 'FAIL@' + f);
  return f < 0;
}

// 8->9: move Ps right past child/parent Ops
seg('8->9', [
  s[8]!,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  // still need Ops before Ps... S9 has Ops then Ps
  s[9]!,
]);

// More careful 8->9
walk('8->9 walk', s[8]!, [
  // move i Ps past i1 Op?
  r`,i \Oc i_1, i_1 \Op, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, i \Op, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j_1 \Op, j \Op, j \Ps j_1, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  s[9]!,
]);

// Try bubble Ps right as pair past Ops
console.log('\n8 candidates:');
const c8 = [
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, i \Ps i_1, i \Op, j \Oc j_1, j_1 \Op, j \Ps j_1, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, i \Op, i \Ps i_1, j \Oc j_1, j_1 \Op, j \Op, j \Ps j_1, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
];
for (let i = 0; i < c8.length; i++) {
  console.log(`c${i}`, just(145, s[8]!, ensure(c8[i]!)) ?? 'FAIL');
}

// 9->10: nPu via Ps
seg('9->10', [
  s[9]!,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  s[10]!,
]);

// 16->17 drop Ps
seg('16->17', [
  s[16]!,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i_1 \Os, j_1 \Os,`,
  s[17]!,
]);

// 18->19 create-copy cancel
seg('18->19', [
  s[18]!,
  r`,i \Oc i_1, i_1 \Op, i_1 \Os, i \Pne j, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu,`,
  r`,i \Pne j, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu,`,
  s[19]!,
]);
