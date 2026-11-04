/**
 * Final gap fixes for thm141 mid paths.
 */
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(141, 'flat');

function walk(label: string, start: string, steps: string[]): string | null {
  let cur = start;
  for (let i = 0; i < steps.length; i++) {
    const next = ensure(steps[i]!);
    const j = just(141, cur, next);
    console.log(`${label}${i}`, j ?? 'FAIL');
    if (!j) {
      console.log('  want', ensure(next).slice(0, 180));
      return null;
    }
    cur = next;
  }
  console.log(label, 'OK');
  return cur;
}

console.log('=== 18->19 Ps left of Oc ===');
const cur = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
walk('dis', cur, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1,i \Oc i_0, j \Oc j_0, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1,i \Oc i_0, j \Ps j_1, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1, j \Ps j_1,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 21->22 from mid ===');
const mid = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i \Ps i_1, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`
);
walk('p2122', mid, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \Ps i_1, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, i \Ps i_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \Ps j_1, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 22->23 finish ===');
const mid23 = ensure(
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, i_1 \On, j \On, j_1 \nPu, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`
);
walk('p2223', mid23, [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, i_1 \On, j_1 \nPu, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j_1 \nPu, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, i_1 \On, j_1 \nPu, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 24->25 finish ===');
const mid25 = ensure(
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On, j_1 \nPu, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`
);
walk('p2425', mid25, [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j \On, j_1 \nPu, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j_1 \nPu, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 27->28 On/nPu past Rc ===');
const start = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \nPu, j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`
);
walk('p2728', start, [
  r`,i \Oc i_1, j \Oc j_1, i \nPu, j \nPu, i \On, Rc(i_1; j_1), j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \nPu, j \nPu, Rc(i_1; j_1), i \On, j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \nPu, Rc(i_1; j_1), j \nPu, i \On, j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \nPu, j \nPu, i \On, j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i \nPu, j \nPu, i \On, j \On, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On,`,
]);
