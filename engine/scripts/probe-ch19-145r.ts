/**
 * Finish 13->14, 10->11 tails; assemble full 6->7; verify all hops.
 */
import { stepsFor, just, ensure, fingerprint, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');

function walk(label: string, start: string, steps: string[], end?: string) {
  let cur = ensure(start);
  console.log('\n===' + label + '===');
  for (let i = 0; i < steps.length; i++) {
    const next = ensure(steps[i]!);
    const j = just(145, cur, next);
    console.log(` ${i}`, j ?? 'FAIL');
    if (!j) {
      console.log('  want', next.slice(0, 150));
      console.log('  have', cur.slice(0, 150));
      return null;
    }
    cur = next;
  }
  if (end) console.log(' end', fingerprint(cur) === fingerprint(ensure(end)) ? 'MATCH' : 'DIFF');
  return cur;
}

const mid13 = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i \Pne j, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`
);
walk('13tail Pne past Ps', mid13, [
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i \Pne j, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
], s[14]!);

walk('FULL 13->14', s[13]!, [
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Pne j, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Pne j, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Pne j, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i \Pne j, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i \Pne j, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
], s[14]!);

const mid10 = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
);
walk('10tail Op past nPu', mid10, [
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \nPu, j \Op, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j_1 \nPu, j \Op, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
], s[11]!);

walk('10tail alt nPu left', mid10, [
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j \Op, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
], s[11]!);

console.log('\n=== assemble FULL 6->7 ===');
const path6 = [
  s[6]!,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // swap Os order
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  // i1 Os to end
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, i_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, i_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, i_1 \Os, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i_1 \Os, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i_1 \Os, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, i_1 \Os, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
  // j1 Os to end
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j_1 \Os, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, j_1 \Os, i \Pne j, i \Op, j \Op, i_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, j_1 \Os, i \Op, j \Op, i_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j_1 \Os, j \Op, i_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, j_1 \Os, i_1 \Os,`,
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
].map(ensure);
const f6 = checkPath(145, path6, null, true);
console.log('6->7', f6 < 0 ? 'OK' : 'FAIL@' + f6, fingerprint(path6[path6.length - 1]!) === fingerprint(ensure(s[7]!)));
