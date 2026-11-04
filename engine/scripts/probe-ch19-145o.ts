import { just, ensure, checkPath, stepsFor, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');

function walk(label: string, start: string, steps: string[]): string | null {
  let cur = ensure(start);
  console.log('\n' + label);
  for (let i = 0; i < steps.length; i++) {
    const next = ensure(steps[i]!);
    const j = just(145, cur, next);
    console.log(` ${i}`, j ?? 'FAIL');
    if (!j) {
      console.log('  want', next.slice(0, 180));
      return null;
    }
    cur = next;
  }
  return cur;
}

function seg(label: string, path: string[]) {
  const f = checkPath(145, path.map(ensure), null, true);
  console.log('\n' + label, f < 0 ? 'OK' : 'FAIL@' + f);
  return f < 0;
}

const after33 = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
);

// Bubble Ps right past Ops one-at-a-time / pair
walk('Ps past Ops', after33, [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j_1 \Op, j \Op, j \Ps j_1, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  s[9]!,
]);

// Try identical-33 style zip
walk('Ps zip Ops', after33, [
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j_1 \Op, j \Op, j \Ps j_1, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i \Ps i_1, j \Op, j \Ps j_1, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  s[9]!,
]);

console.log('\nfrom after33:');
const cands = [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, j \Ps j_1, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
];
for (let i = 0; i < cands.length; i++) {
  console.log(`c${i}`, just(145, after33, ensure(cands[i]!)) ?? 'FAIL');
}

// 9->10 nPu via Ps - try identical-81
console.log('\n9->10 cands:');
const c9 = [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  // need nPu next to Ps first
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
];
for (let i = 0; i < c9.length; i++) {
  console.log(`n${i}`, just(145, s[9]!, ensure(c9[i]!)) ?? 'FAIL');
}

// Move nPu next to Ps first from S9
walk('nPu to Ps', s[9]!, [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  // drop original? S10 has i1 nPu without i nPu
  s[10]!,
]);
