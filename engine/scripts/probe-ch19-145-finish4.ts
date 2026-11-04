import { just, ensure, stepsFor, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');

function walk(label: string, start: string, steps: string[], end?: string): string | null {
  let cur = ensure(start);
  console.log('\n===' + label + '===');
  for (let i = 0; i < steps.length; i++) {
    const next = ensure(steps[i]!);
    const j = just(145, cur, next);
    console.log(` ${i}`, j ?? 'FAIL');
    if (!j) {
      console.log('  want', next.slice(0, 170));
      console.log('  have', cur.slice(0, 170));
      return null;
    }
    cur = next;
  }
  if (end) console.log(' end', fingerprint(cur) === fingerprint(ensure(end)) ? 'MATCH' : 'DIFF');
  return cur;
}

const mid = ensure(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, j \Ps j_1, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
);

const cands = [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, j \Ps j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, i \Op, j \Ps j_1, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j \Ps j_1, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
];
for (let i = 0; i < cands.length; i++) {
  console.log(`c${i}`, just(145, mid, ensure(cands[i]!)) ?? 'FAIL');
}

walk(
  '8->9 cont',
  mid,
  [
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, i \Op, j \Ps j_1, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j \Ps j_1, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i \Ps i_1, j \Op, j \Ps j_1, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    s[9]!,
  ],
  s[9]!
);

// 9->10, 12->13, 14->19 quick probes
walk(
  '9->10',
  s[9]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    s[10]!,
  ],
  s[10]!
);

walk(
  '12->13 drop On',
  s[12]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \On, i \Op, j \On, j \Op, i \Pne j, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Pne j, i \On, i \Op, j \On, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  ],
  s[13]!
);

walk(
  '14->15 Ps right past Ops',
  s[14]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Ps i_1, i \Op, j \Ps j_1, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    s[15]!,
  ],
  s[15]!
);
