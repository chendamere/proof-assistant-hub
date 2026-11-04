import { just, ensure, stepsFor, fingerprint, checkPath } from './ch19-lab';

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
      return null;
    }
    cur = next;
  }
  if (end) console.log(' end', fingerprint(cur) === fingerprint(ensure(end)) ? 'MATCH' : 'DIFF');
  return cur;
}

walk(
  '8->9',
  s[8]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, j \Ps j_1, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, i \Op, j \Ps j_1, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j \Ps j_1, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i \Ps i_1, j \Ps j_1, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i \Ps i_1, j \Op, j \Ps j_1, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    s[9]!,
  ],
  s[9]!
);

// 14->15 reverse of 8->9 (Ps left past Ops → Ps right)
// S14: i Pne, i Ps, j Ps, i1 Op, j1 Op, i Op, j Op, i1 nPu, j1 nPu, Os
// S15: i Pne, i1 Op, j1 Op, i Op, j Op, i Ps, j Ps, i1 nPu, j1 nPu, Os
walk(
  '14->15',
  s[14]!,
  [
    // mirror of 8->9 but Ps moving right past Ops
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
  ]
);

console.log('\n14 cands:');
const c14 = [
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Ps i_1, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
];
for (let i = 0; i < c14.length; i++) {
  console.log(`c${i}`, just(145, s[14]!, ensure(c14[i]!)) ?? 'FAIL');
}

// From c0 if works, continue
walk(
  '14->15 via zip',
  s[14]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, i \Op, j_1 \Op, j \Ps j_1, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Op, i \Ps i_1, j_1 \Op, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Op, j_1 \Op, i \Ps i_1, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    s[15]!,
  ],
  s[15]!
);

// 15->16, 16->17, 17->18, 18->19
walk(
  '15->16',
  s[15]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i_1 \Os, j_1 \Os,`,
    s[16]!,
  ],
  s[16]!
);

walk(
  '16->17',
  s[16]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i_1 \Os, j_1 \Os,`,
    // drop Ps via copy-identical reverse - need Ps next to Oc
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    s[17]!,
  ],
  s[17]!
);

walk(
  '17->18',
  s[17]!,
  [
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Pne j, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Op, j_1 \Os, i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`,
  ],
  s[18]!
);

walk(
  '18->19',
  s[18]!,
  [
    r`,i \Oc i_1, i_1 \Op, i_1 \Os, i \Pne j, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu,`,
    r`,i \Pne j, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu,`,
    s[19]!,
  ],
  s[19]!
);
