import { just, fingerprint, stepsFor } from './ch24-lab';

function items(e: string): string[] {
  return e.replace(/^,/, '').replace(/,$/, '').split(',').map((x) => x.trim()).filter(Boolean);
}
function join(a: string[]) { return ',' + a.join(',') + ','; }

const s = stepsFor(23, 'flat');
// After my edits hops shifted - use fingerprints from earlier fails
const A9 = ',m \\nPs j,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,j \\nPn m,m \\nPs k,Del(j),k \\Os,';
const B9 = ',j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,j \\nPn m,m \\nPs j,k \\nPs j,m \\nPs k,Del(j),k \\Os,';

let cur = items(A9);
const goal = items(B9);
const path = [join(cur)];
// Prefer swaps that place goal[i] correctly
for (let step = 0; step < 30; step++) {
  if (fingerprint(join(cur)) === fingerprint(join(goal))) break;
  let best: { i: number; next: string[]; score: number } | null = null;
  for (let i = 0; i < cur.length - 1; i++) {
    const next = cur.slice();
    [next[i], next[i + 1]] = [next[i + 1]!, next[i]!];
    if (!just(23, join(cur), join(next))) continue;
    let score = 0;
    for (let j = 0; j < goal.length; j++) if (next[j] === goal[j]) score++;
    if (!best || score > best.score) best = { i, next, score };
  }
  if (!best) { console.log('stuck at', fingerprint(join(cur))); break; }
  console.log('swap', best.i, cur[best.i], '<->', cur[best.i + 1], 'score', best.score, just(23, join(cur), join(best.next)));
  cur = best.next;
  path.push(join(cur));
}
console.log('reached', fingerprint(join(cur)) === fingerprint(join(goal)), 'steps', path.length - 1);

// hop12 drop - reuse thm17 style
const A12 = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,Del(j),m \\nPs k,k \\Os,';
const B12 = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),m \\nPs k,k \\Os,';
const p12 = [
  A12,
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,j \\nPs k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,j \\nPu,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,Del(j),m \\nPs k,k \\Os,', // drop Pn? wrong
];
// Better mirror thm17o
const p12b = [
  A12,
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,j \\nPs k,Del(j),m \\nPs k,k \\Os,', // flip
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,Del(j),m \\nPs k,k \\Os,', // drop nPs 160
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,Del(j),m \\nPs k,k \\Os,', // drop Pnm 172
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,j \\nPu,Del(j),m \\nPs k,k \\Os,', // reorder
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,Del(j),m \\nPs k,k \\Os,', // drop Pn 322 - need Oc On with k not j Oc... j Oc k, k On, j Pn k
];
console.log('\nhop12b:');
for (let i = 0; i < p12b.length - 1; i++) console.log(i, just(23, p12b[i]!, p12b[i + 1]!) ?? 'FAIL');

// Fix: drop Pn while keeping Oc On
const after172 = p12b[3]!;
const ordPn = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,j \\nPu,Del(j),m \\nPs k,k \\Os,';
const dropPn = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,Del(j),m \\nPs k,k \\Os,';
const ordNpu = ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,Del(j),m \\nPs k,k \\Os,'; // wait
const dropNpu = B12; // need also drop... B12 still has j Pn k!
console.log('B12', fingerprint(B12));
console.log('after172->ord', just(23, after172, ordPn));
console.log('ord->dropPn', just(23, ordPn, dropPn));
console.log('dropPn->B12', just(23, dropPn, B12)); // B12 has Pn still - so we should NOT drop Pn?

// B12: m nPs j, j nPn m, j Oc k, k On, j Pn k, Del, m nPs k, k Os
// A12 has extra: j nPu, j Pnm k, k nPs j
// So drop nPu, Pnm, k nPs — keep Pn!
console.log('\ncorrect hop12: drop nPu, Pnm, k nPs only');
const q = [
  A12,
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,j \\nPs k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,j \\Pnm k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\nPu,j \\Pn k,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,j \\nPu,Del(j),m \\nPs k,k \\Os,',
  ',m \\nPs j,j \\nPn m,j \\Oc k,k \\On,j \\Pn k,Del(j),j \\nPu,m \\nPs k,k \\Os,',
  B12,
];
for (let i = 0; i < q.length - 1; i++) console.log(i, just(23, q[i]!, q[i + 1]!) ?? 'FAIL');
