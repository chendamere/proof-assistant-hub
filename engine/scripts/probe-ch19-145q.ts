/**
 * Finish 6->7, 10->11, 11->12, 13->14.
 */
import { stepsFor, just, ensure, fingerprint } from './ch19-lab';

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

console.log('=== 11->12 swap On/Op ===');
const m11 = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, i \On, j \Op, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
);
walk('swap', m11, [
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \On, i \Op, j \Op, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \On, i \Op, j \On, j \Op, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
], s[12]!);

walk('FULL 11->12', s[11]!, [
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, i \On, j \Op, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \On, i \Op, j \Op, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \On, i \Op, j \On, j \Op, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
], s[12]!);

console.log('\n=== 13->14 atom Pne left ===');
walk('13->14', s[13]!, [
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Pne j, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Pne j, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Pne j, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i \Pne j, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
], s[14]!);

console.log('\n=== 10->11 like 14->15 ===');
walk('10->11', s[10]!, [
  // Ps left: currently after j Op
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i \Ps i_1, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j_1 \Op, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, i \Op, j_1 \Op, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, i \Op, j_1 \Op, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  // now j Ps left; also need drop i Op j Op from middle to after nPu - S11 has i1 Op, j1 Op, i1 nPu, j1 nPu, i Op, j Op
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, i \Op, j_1 \Op, j \Ps j_1, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, i \Op, j \Ps j_1, j_1 \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, i \Op, j_1 \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  // move i Op, j Op right past nPu
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
], s[11]!);

console.log('\n=== 6->7 FULL from Os end start ===');
// After i1 Os at end:
const afterI = ensure(
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`
);
walk('j1 Os to end + rearrange', afterI, [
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
  // rearrange to S7: i Oc i1, j Oc j1, i1 Op, i Op, j1 Op, j Op, ...
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
], s[7]!);
