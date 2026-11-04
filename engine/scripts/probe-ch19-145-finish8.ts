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

walk(
  '14->15',
  s[14]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j \Ps j_1, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Ps i_1, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Ps i_1, i \Op, j \Ps j_1, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, i \Ps i_1, j \Ps j_1, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, i \Ps i_1, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    s[15]!,
  ],
  s[15]!
);

// 16->17: bubble Ps left to Oc
walk(
  '16->17',
  s[16]!,
  [
    // nPu next to Ps already-ish; move Ps left past Ops using 38 reverse
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, i \Ps i_1, j \Op, j \Ps j_1, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Ps i_1, i \Op, j \Ps j_1, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    // Pne past Ps right (97 reverse): i Pne, i Ps → i Ps, i Pne? ne-97 is i Pne j, m Ps n ⟺ m Ps n, i Pne j
    // so from i Pne, i Ps → i Ps, i Pne
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    // identical-33 reverse: Ps next to Oc
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    // drop Ps
    s[17]!,
  ],
  s[17]!
);

// 17->18 rearrange Os next to child Op
walk(
  '17->18',
  s[17]!,
  [
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i \Pne j, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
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
    r`,i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`,
  ],
  s[19]!
);
