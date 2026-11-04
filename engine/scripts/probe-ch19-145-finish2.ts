import { just, ensure, checkPath, stepsFor, fingerprint } from './ch19-lab';
import { theorems } from '../../src/data/theorems';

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
      console.log('  want', next.slice(0, 160));
      return null;
    }
    cur = next;
  }
  if (end) console.log(' end', fingerprint(cur) === fingerprint(ensure(end)) ? 'MATCH' : 'DIFF');
  return cur;
}

const t38 = theorems.find((t) => t.id.includes('null-comparison-38'));
console.log('null-38', t38?.leftSide, '⟺', t38?.rightSide);
const t97 = theorems.find((t) => t.id.includes('number-equal-relationship-97'));
console.log('ne-97', t97?.leftSide, '⟺', t97?.rightSide);

// 10->11 finish with null-38 zip
const have1011 = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
);
walk(
  '10->11 nPu left',
  have1011,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \nPu, j \Op, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j_1 \nPu, j \Op, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  ],
  s[11]!
);

// 13->14 finish: after Pne left, move nPu past parent Ops  
const afterPne = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`
);
walk(
  '13->14 nPu past Op',
  afterPne,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j_1 \nPu, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \nPu, j \Op, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    s[14]!,
  ],
  s[14]!
);

// 8->9: use identical-38 one Op at a time from after33
const after33 = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
);
walk(
  '8->9 id38 steps',
  after33,
  [
    // Ps past i1 Op: i Ps i1, i1 Op -> i1 Op, i Ps i1  (38)
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    // wait - need zip first. Try: i Ps i1, i1 Op -> i1 Op, i Ps (for i only), keeping j Ps j1, j1 Op together
    // Actually from after33 both Ps then both child Ops then parent Ops.
    // Step: swap i1 Op left through... can't skip j Ps.
    // Zip first: i Ps, i1 Op, j Ps, j1 Op, i Op, j Op
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  ]
);

// From earlier c1 worked for zip-ish - recheck
console.log(
  'zip child Op into Ps',
  just(
    145,
    after33,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
    )
  )
);
console.log(
  'zip proper',
  just(
    145,
    after33,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
    )
  )
);
console.log(
  'Ps past i1 Op only (i side)',
  just(
    145,
    after33,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, j \Ps j_1, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
    )
  )
);
console.log(
  'both child Ops left past both Ps',
  just(
    145,
    after33,
    ensure(
      r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Ps i_1, j \Ps j_1, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
    )
  )
);

// operators-15 on each pair: i Ps i1, i1 Op, i Op?
console.log(
  'mini 15',
  just(145, ensure(r`,i \Ps i_1, i_1 \Op, i \Op,`), ensure(r`,i_1 \Op, i \Op, i \Ps i_1,`))
);
console.log(
  'mini 38',
  just(145, ensure(r`,i \Ps i_1, i_1 \Op,`), ensure(r`,i_1 \Op, i \Ps i_1,`))
);
