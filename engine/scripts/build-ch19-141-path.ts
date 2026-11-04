/**
 * Assemble and validate the full mid-path for thm141, write JSON.
 */
import fs from 'fs';
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';

const r = String.raw;
const book = stepsFor(141, 'flat');

function E(...parts: string[]) {
  return ensure(parts.join(''));
}

/** Expand a hop book[i]→book[i+1] into a validated mid list (excluding endpoints). */
type Seg = { from: number; to: number; mids: string[] };

const segs: Seg[] = [];

function add(from: number, to: number, mids: string[]) {
  const path = [book[from]!, ...mids.map((m) => ensure(m)), book[to]!];
  const f = checkPath(141, path, null, false);
  if (f >= 0) {
    console.error(`SEG ${from}->${to} FAIL@${f}`);
    for (let i = 0; i < path.length - 1; i++) {
      console.error(`  ${i}->${i + 1}`, just(141, path[i]!, path[i + 1]!) ?? 'FAIL');
    }
    throw new Error(`seg ${from}->${to} failed`);
  }
  console.log(`SEG ${from}->${to} OK (+${mids.length} mids)`);
  segs.push({ from, to, mids: mids.map((m) => ensure(m)) });
}

// ---- 1->2 create-copy ----
add(1, 2, [
  r`,i \nPu, j \nPu, i \Oc i_1, i_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
]);

// ---- 2->3 Os bubble + Rc intro ----
add(2, 3, [
  r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i_1 \Os, j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
]);

// ---- 3->4 Os walk + Rc bubble (long) ----
{
  const i1 = [
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, i_1 \Os, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i_1 \Os, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, i_1 \Os, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, i_1 \Os, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_1 \Os, i_0 \Pe j_0, i_0 \Os, j_0 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_1 \Os, i_0 \Os, j_0 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, i_1 \Os, j_0 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), j_1 \Os, i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
  ];
  const j1 = [
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j_1 \Os, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, j_1 \Os, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j_1 \Os, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, j_1 \Os, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), j_1 \Os, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, j_1 \Os, i_0 \Os, j_0 \Os, i_1 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_1 \Os, j_0 \Os, i_1 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, j_1 \Os, i_1 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \On, j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  ];
  const rc = [
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, Rc(i_1; j_1), j \On, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, j \On, Rc(i_1; j_1), i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \nPu, j \nPu, i \Oc i_1, j \Oc j_1, i \On, j \On, i \Oc i_0, Rc(i_1; j_1), j \Oc j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  ];
  add(3, 4, [...i1, ...j1, ...rc]);
}

// ---- 4->5 nPu past Oc ----
add(4, 5, [
  r`,i \nPu, i \Oc i_1, j \nPu, j \Oc j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \nPu, j \nPu, j \Oc j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

// ---- 5->6 Ps intro ----
add(5, 6, [
  r`,i \Oc i_1, i \Ps i_1, i \nPu, j \Oc j_1, j \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

// ---- 6->7 nPu via Ps ----
add(6, 7, [
  r`,i \Oc i_1, i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, j \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1),Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

// ---- 7->8 nPu bubble ----
{
  const n = [
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, i_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On, i_1 \nPu,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, i_1 \nPu, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, j_1 \nPu,i \Oc i_0, j \Oc j_0, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j_1 \nPu, j \Oc j_0, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \nPu, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  ];
  add(7, 8, n);
}

// 8->9 already PASS (rc-5)

// ---- 9->10 nPu/On left ----
{
  const p = [
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \nPu, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i \Oc i_0, j_1 \nPu, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, j_1 \nPu,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j_1 \nPu, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j \Ps j_1, j_1 \nPu, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, j \Oc j_0, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On,i \Oc i_0, i_1 \On, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, j \On, i_1 \On,i \Oc i_0, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On,i \Oc i_0, j \Oc j_0, j_1 \On, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On,i \Oc i_0, j_1 \On, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  ];
  add(9, 10, p);
}

// ---- 10->11 ----
add(10, 11, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, i \Ps i_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \Ps i_1, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \Ps i_1, i \On, j \Ps j_1, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

// ---- 11->12 ----
add(11, 12, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i \Ps i_1, i_1 \On, j \Ps j_1, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, i \Ps i_1, j \Ps j_1, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, i \Ps i_1, j \On, j \Ps j_1, j_1 \On,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

// ---- 12->13 ----
add(12, 13, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, i \Ps i_1, j \On, j_1 \On, j \Ps j_1,i \Oc i_0, i \Ps i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

// ---- 13->14 ----
add(13, 14, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, i \Ps i_1, j_1 \On, j \Ps j_1,i \Oc i_0, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1, j \Ps j_1,i \Oc i_0, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1,i \Oc i_0, j \Ps j_1, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Ps j_1, i \Ps i_0, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j \Oc j_0, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, i \Ps i_0, j \Oc j_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

// ---- 14->15 ----
add(14, 15, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i_1 \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

// 15->16 PASS

// ---- 16->17 Ps dup + bubble ----
add(16, 17, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, i_1 \Ps i_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, i_1 \Ps i_0, Rc(i_1; j_1), Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, Rc(i_1; j_1), i_1 \Ps i_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), j_1 \Ps j_0, i_1 \Ps i_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), i_1 \Ps i_0, Rc(i_0; j_0), j_1 \Ps j_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

// ---- 17->18 Pe subst ----
add(17, 18, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), j_1 \Ps j_0, i_1 \Ps i_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), j_1 \Ps j_0, i_1 \Ps i_0, i_1 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), j_1 \Ps j_0, i_1 \Ps i_0, j_0 \Pe i_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, j_0 \Pe i_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Pe i_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

// ---- 18->19 discharge ----
add(18, 19, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i_1 \Ps i_0, j \Ps j_1, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, i \Ps i_0, j \Oc j_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_0, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_1, j \Oc j_0, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1,i \Oc i_0, j \Oc j_0, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1,i \Oc i_0, j \Ps j_1, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

console.log('\nEarly/mid segs validated. Continuing late hops in part 2...');
fs.writeFileSync(
  'engine/scripts/out/ch19-141-segs-partial.json',
  JSON.stringify(segs, null, 0)
);
console.log('wrote partial segs', segs.length);
