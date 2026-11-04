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
      return null;
    }
    cur = next;
  }
  if (end) console.log(' end', fingerprint(cur) === fingerprint(ensure(end)) ? 'MATCH' : 'DIFF');
  return cur;
}

// 14->15: mirror of 8->9 (Ps start left of Ops, move right)
// 8->9 path (Ops region only):
// Ps Ps Op Op Op Op
// Ps Op Ps Op Op Op  (zip)
// Op Ps Ps Op Op Op
// Op Ps Op Ps Op Op
// Op Op Ps Ps Op Op
// Op Op Ps Op Ps Op
// Op Op Op Ps Ps Op
// Op Op Op Ps Op Ps
// Op Op Op Op Ps Ps
walk(
  '14->15',
  s[14]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j \Ps j_1, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i_1 \Op, wait`,
  ]
);

// Fix: after step1 have i1 Op, i Ps, j Ps, j1 Op, i Op, j Op
// Continue carefully
walk(
  '14->15b',
  s[14]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j \Ps j_1, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Ps i_1, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Ps i_1, i \Op, j \Ps j_1, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, i \Ps i_1, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, i \Ps i_1, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    // gather
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
  ],
  s[15]!
);

// 15->16 with 81 one-at-a-time (reverse of 9->10)
walk(
  '15->16',
  s[15]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i_1 \Os, j_1 \Os,`,
    // bubble nPu right past? S16 has i Ps, j Ps, i nPu, j nPu together - already
    // Actually S16: ... i Ps i1, j Ps j1, i nPu, j nPu, Os - same as after 81 if we reorder
    s[16]!,
  ],
  s[16]!
);

// 16->17: move Ps to Oc then drop
walk(
  '16->17',
  s[16]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \Ps j_1, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    // drop Ps
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
  ],
  s[17]!
);
