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
  return cur;
}

console.log('=== 21->22 j Ps walk left ===');
const mid = ensure(
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \Ps j_1, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`
);
walk('j', mid, [
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, j \Ps j_1, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 22->23 j On walk ===');
const m23 = ensure(
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j_1 \nPu, j \On, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`
);
walk('on', m23, [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, i_1 \On, j_1 \nPu, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

console.log('\n=== 27->28 Os past nPu ===');
const m28 = ensure(
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i \nPu, j \nPu, i_1 \Os, i \On, j \On, j_1 \Os,`
);
walk('os', m28, [
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i \nPu, i_1 \Os, j \nPu, i \On, j \On, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, i \nPu, j \nPu, i \On, j \On, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, i \nPu, j \nPu, i \On, j_1 \Os, j \On,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, i \nPu, j \nPu, j_1 \Os, i \On, j \On,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, i \nPu, j_1 \Os, j \nPu, i \On, j \On,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On,`,
]);
