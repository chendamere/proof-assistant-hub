/**
 * Finish 16-19 and late reverse hops 19-28.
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
      console.log('  want', ensure(next).slice(0, 200));
      console.log('  cur ', ensure(cur).slice(0, 200));
      return null;
    }
    cur = next;
  }
  return cur;
}

console.log('=== 16->17 finish ===');
const curBub = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), j_1 \Ps j_0, i_1 \Ps i_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const bub = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_0; j_0), i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), i_1 \Ps i_0, Rc(i_0; j_0), j_1 \Ps j_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0), i_1 \Ps i_0, j_1 \Ps j_0, i_0 \Pe j_0, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const a17 = walk('bub', curBub, bub);
console.log('~S17', a17 ? fingerprint(a17) === fingerprint(s[17]!) : false);

console.log('\n=== 18->19 discharge via 70 + 73 + copy-id ===');
const m0 = ensure(
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`
);
const dis = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // drop i1 pair
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // drop j1 pair
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, i_1 \Ps i_0, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // 73: i Ps i1, i1 Ps i0 → i Ps i1, i Ps i0
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j_1 \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, i \Ps i_0, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // move i Ps i0 next to i Oc i0
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, i \Ps i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // drop i Ps i0
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, j \Ps j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // similarly j: move j Ps j0 next to j Oc j0 and drop
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, j \Ps j_0, i \Ps i_1, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Oc i_0, j \Oc j_0, i \Ps i_1, j \Ps j_1, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // bubble i Ps, j Ps left of Oc
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1,i \Oc i_0, j \Ps j_1, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, i \Ps i_1, j \Ps j_1,i \Oc i_0, j \Oc j_0, Rc(i_1; j_1), Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
];
const a19 = walk('dis', m0, dis);
console.log('~S19', a19 ? fingerprint(a19) === fingerprint(s[19]!) : false);

console.log('\n=== 19->20 create-copy discharge Oc0/Os0 ===');
console.log('S19', ensure(s[19]!));
console.log('S20', ensure(s[20]!));
// Move Oc0/Rc0/Os0 together then create-copy cancel; also rearrange Pe/Rc1
const p1920 = [
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i \Oc i_0, j \Oc j_0, Rc(i_0; j_0),i_1 \Pe j_1, i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1,i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), i_0 \Os, j_0 \Os, i_1 \Os, j_1 \Os,`,
  // move Os next to Oc for create-copy - need i0 Os next to i Oc i0
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1,i \Oc i_0, i_0 \Os, j \Oc j_0, Rc(i_0; j_0), j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1,i \Oc i_0, i_0 \Os, j \Oc j_0, j_0 \Os, Rc(i_0; j_0), i_1 \Os, j_1 \Os,`,
  // rc-9 cancel Rc with Os? or create-copy cancel Oc+Os
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1,i \Oc i_0, i_0 \Os, j \Oc j_0, j_0 \Os, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On,i \Ps i_1, j \Ps j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
// S20 still has i Oc i0, j Oc j0, Rc0, i0 Os, j0 Os - then 20->21 is rc-10 which folds those away!
// So 19->20 just rearranges; 20->21 already PASS with rc-10.
walk('p1920', s[19]!, p1920.slice(0, 2));
console.log('alt path to S20', checkPath(141, [s[19]!, ensure(p1920[0]!), ensure(p1920[1]!), s[20]!], null, true));

console.log('\n=== 21->27 reverse of early ===');
// 21->22: bubble Ps left past nPu - reverse of identical-55
const p2122 = [
  r`,i \Oc i_1,i \Ps i_1,i_1 \nPu, j \Oc j_1, j_1 \nPu, j \Ps j_1, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1,i_1 \nPu, j \Oc j_1, j \Ps j_1,j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
walk('p2122', s[21]!, p2122);
console.log('~S22', fingerprint(ensure(p2122[1]!)) === fingerprint(s[22]!));

// 22->23: bubble nPu/On right
const p2223 = [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1,i_1 \nPu, j \Ps j_1,j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1,i_1 \nPu, j_1 \nPu, i \On, i_1 \On, j \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On,i_1 \nPu, j \On, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i_1 \nPu, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i_1 \nPu, i_1 \On, j_1 \nPu, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
walk('p2223', s[22]!, p2223);

// 23->24 drop On via rc-5 reverse? S8->S9 used rc-5 to ADD On. So reverse drops On.
console.log('23->24', just(141, s[23]!, s[24]!));
const p2324 = [
  r`,i \Oc i_1,i \Ps i_1, j \Oc j_1, j \Ps j_1, i \On, j \On,i_1 \nPu, j_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
console.log('via add then? S23 already has On on i1. Drop:');
console.log('direct rc-5 reverse', just(141,
  ensure(r`,i_1 \nPu, i_1 \On, j_1 \nPu, j_1 \On, Rc(i_1; j_1),`),
  ensure(r`,i_1 \nPu, j_1 \nPu, Rc(i_1; j_1),`)
));

// 24->25 bubble nPu left
const p2425 = [
  r`,i \Oc i_1,i \Ps i_1, i_1 \nPu, j \Oc j_1, j \Ps j_1,j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
console.log('24->m', just(141, s[24]!, ensure(p2425[0]!)));
console.log('m~S25', fingerprint(ensure(p2425[0]!)) === fingerprint(s[25]!));

// 25->26 nPu via Ps (identical-81 reverse)
const p2526 = [
  r`,i \Oc i_1,i \Ps i_1, i \nPu, j \Oc j_1, j \Ps j_1,j_1 \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1,i \Ps i_1, i \nPu, j \Oc j_1, j \Ps j_1,j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
walk('p2526', s[25]!, p2526);

// 26->27 drop Ps (copy-identical reverse)
const p2627 = [
  r`,i \Oc i_1, i \nPu,i \Ps i_1, j \Oc j_1,j \nPu, j \Ps j_1, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, i \nPu, j \Oc j_1,j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
];
walk('p2627', s[26]!, [
  r`,i \Oc i_1,i \Ps i_1, i \nPu, j \Oc j_1, j \Ps j_1,j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  ...p2627,
]);

// 27->28 bubble nPu/On right
const p2728 = [
  r`,i \Oc i_1, j \Oc j_1, i \nPu,j \nPu, i \On, j \On, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1), i \nPu,j \nPu, i \On, j \On,i_1 \Pe j_1, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i \nPu,j \nPu, i \On, j \On, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, Rc(i_1; j_1),i_1 \Pe j_1, i_1 \Os, j_1 \Os, i \nPu,j \nPu, i \On, j \On,`,
];
walk('p2728', s[27]!, p2728);
