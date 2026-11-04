/**
 * Finish 13->14 Op left past nPu; assemble FULL 10->11.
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
  if (end) {
    const match = fingerprint(cur) === fingerprint(ensure(end));
    console.log(' end', match ? 'MATCH' : 'DIFF');
    if (!match) {
      console.log('  got ', cur);
      console.log('  want', ensure(end));
    }
  }
  return cur;
}

const afterPne = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`
);

walk('Op left past nPu', afterPne, [
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j_1 \nPu, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \nPu, j \Op, j_1 \nPu, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
], s[14]!);

walk('FULL 13->14', s[13]!, [
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Pne j, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Pne j, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Pne j, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i \Pne j, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i \Pne j, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j_1 \nPu, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j \Op, j_1 \nPu, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \nPu, j \Op, j_1 \nPu, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
], s[14]!);

walk('FULL 10->11', s[10]!, [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i \Ps i_1, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j_1 \Op, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, i \Op, j_1 \Op, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, i \Op, j_1 \Op, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, i \Op, j_1 \Op, j \Ps j_1, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, i \Op, j \Ps j_1, j_1 \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, i \Op, j_1 \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \nPu, j \Op, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j \Op, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j_1 \nPu, j \Op, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
], s[11]!);
