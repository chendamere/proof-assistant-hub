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

// Complete 8->9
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
    s[9]!,
  ],
  s[9]!
);

// 9->10 one side at a time for 81
walk(
  '9->10',
  s[9]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    s[10]!,
  ],
  s[10]!
);

// 12->13: drop On via create-next-prev reverse - first drop trailing Op?
console.log('S12', ensure(s[12]!));
console.log('S13', ensure(s[13]!));
// S12 has i On, i Op, j On, j Op and trailing i Op j Op
// S13 drops On and the On-adjacent Op pair
walk(
  '12->13',
  s[12]!,
  [
    // drop i On, i Op via reverse create-next-prev
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, j \On, j \Op, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  ],
  s[13]!
);

// 14->15 reverse of 8->9 Ps movement
walk(
  '14->15',
  s[14]!,
  [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, i \Ps i_1, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    s[15]!,
  ],
  s[15]!
);
