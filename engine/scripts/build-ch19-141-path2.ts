/**
 * Late hops 19-28 for thm141 + assemble full path from partial segs.
 */
import fs from 'fs';
import { stepsFor, just, ensure, checkPath, fingerprint } from './ch19-lab';

const r = String.raw;
const book = stepsFor(141, 'flat');

type Seg = { from: number; to: number; mids: string[] };

function add(segs: Seg[], from: number, to: number, mids: string[]) {
  const path = [book[from]!, ...mids.map((m) => ensure(m)), book[to]!];
  const f = checkPath(141, path, null, false);
  if (f >= 0) {
    console.error(`SEG ${from}->${to} FAIL@${f}`);
    for (let i = 0; i < path.length - 1; i++) {
      console.error(`  ${i}->${i + 1}`, just(141, path[i]!, path[i + 1]!) ?? 'FAIL');
      if (i === f) {
        console.error('  A', fingerprint(path[i]!));
        console.error('  B', fingerprint(path[i + 1]!));
      }
    }
    throw new Error(`seg ${from}->${to} failed`);
  }
  console.log(`SEG ${from}->${to} OK (+${mids.length})`);
  segs.push({ from, to, mids: mids.map((m) => ensure(m)) });
}

const segs: Seg[] = JSON.parse(fs.readFileSync('engine/scripts/out/ch19-141-segs-partial.json', 'utf8'));

// ---- 19->20 Rc/Pe reorder ----
add(segs, 19, 20, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1,i \Oc i_0, Rc(i_1; j_1), j \Oc j_0, Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i \Oc i_0, j \Oc j_0, Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i \Oc i_0, j \Oc j_0, i_1 \Pe j_1, Rc(i_0; j_0), i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i \Oc i_0, i_1 \Pe j_1, j \Oc j_0, Rc(i_0; j_0), i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
]);

// 20->21 PASS (rc-10)

// ---- 21->22 Ps left ----
add(segs, 21, 22, [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, i \Ps i_1, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, i \Ps i_1, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i \Ps i_1, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \Ps i_1, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, i \Ps i_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, i \Ps i_1, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \Ps j_1, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, j \Ps j_1, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

// ---- 22->23 nPu/On bubble ----
add(segs, 22, 23, [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1,i_1 \nPu, j \Ps j_1,j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1,i_1 \nPu, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j_1 \nPu, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j_1 \nPu, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j_1 \nPu, j \On, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, i_1 \On, j_1 \nPu, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

// ---- 23->24 drop On via rc-5 ----
add(segs, 23, 24, [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On, i_1 \nPu, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

// ---- 24->25 nPu left ----
add(segs, 24, 25, [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, i_1 \nPu, j \On, j_1 \nPu, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j \On, j_1 \nPu, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, i \On, j_1 \nPu, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

// ---- 25->26 nPu via Ps ----
add(segs, 25, 26, [
  r`,i \Oc i_1,i \Ps i_1, i \nPu, j \Oc j_1, j \Ps j_1,j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

// ---- 26->27 drop Ps ----
add(segs, 26, 27, [
  r`,i \Oc i_1, i \nPu, j \Oc j_1, j \Ps j_1,j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
]);

// ---- 27->28 bubble ----
add(segs, 27, 28, [
  r`,i \Oc i_1, j \Oc j_1, i \nPu, j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \nPu, j \nPu, i \On, Rc(i_1; j_1), j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \nPu, j \nPu, Rc(i_1; j_1), i \On, j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \nPu, Rc(i_1; j_1), j \nPu, i \On, j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \nPu, j \nPu, i \On, j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \nPu, j \nPu, i \On, i_1 \Pe j_1, j \On, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \nPu, j \nPu, i_1 \Pe j_1, i \On, j \On, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \nPu, i_1 \Pe j_1, j \nPu, i \On, j \On, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i \nPu, j \nPu, i \On, j \On, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i \nPu, j \nPu, i \On, i_1 \Os, j \On, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i \nPu, j \nPu, i_1 \Os, i \On, j \On, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i \nPu, i_1 \Os, j \nPu, i \On, j \On, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, i \nPu, j \nPu, i \On, j \On, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, i \nPu, j \nPu, i \On, j_1 \Os, j \On,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, i \nPu, j \nPu, j_1 \Os, i \On, j \On,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, i \nPu, j_1 \Os, j \nPu, i \On, j \On,`,
]);

// Assemble full path
const midMap = new Map<number, string[]>();
for (const seg of segs) {
  midMap.set(seg.from, seg.mids);
}

const full: string[] = [];
for (let i = 0; i < book.length; i++) {
  full.push(ensure(book[i]!));
  const mids = midMap.get(i);
  if (mids) full.push(...mids);
}

console.log('\nFull path length', full.length);
const failAt = checkPath(141, full, null, true);
console.log('full checkPath', failAt < 0 ? 'PASS' : 'FAIL@' + failAt);

if (failAt < 0) {
  fs.writeFileSync('engine/scripts/out/ch19-141-path-full.json', JSON.stringify(full));
  fs.writeFileSync('engine/scripts/out/ch19-141-segs-full.json', JSON.stringify(segs));
  console.log('wrote ch19-141-path-full.json');
}
