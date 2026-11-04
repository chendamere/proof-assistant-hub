/**
 * From partial3: Oc/Rc regroup + Os redistrib + push into Bb + Pne fold.
 */
import fs from 'fs';
import { just, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const path: string[] = JSON.parse(fs.readFileSync('engine/scripts/out/ch19-128-path-partial3.json', 'utf8'));
console.log('resume n=', path.length);

function add(expr: string, expect?: string) {
  const e = ensure(expr);
  if (ensure(path[path.length - 1]!) === e) {
    console.log(`skip identity (want ${expect})`);
    return;
  }
  const j = just(128, path[path.length - 1]!, e);
  const i = path.length - 1;
  console.log(`${i}->${path.length}: ${j ?? 'FAIL'} (want ${expect})`);
  if (!j) {
    console.log('  L', path[path.length - 1]);
    console.log('  R', e);
    throw new Error(`hop fail at ${i}`);
  }
  path.push(e);
}

let cur = path[path.length - 1]!;

function hop(nextRaw: string, label: string) {
  add(nextRaw, label);
  cur = path[path.length - 1]!;
}

// ---- Oc/Rc regroup (probe-ch19-128aj, normalized) ----
hop(
  cur.replace(
    'i \\Oc i_0,i \\Oc i_1,j \\Oc j_0,j \\Oc j_1,Rc(i_0; j_0),Rc(i_1; j_1)',
    'i \\Oc i_0,j \\Oc j_0,i \\Oc i_1,j \\Oc j_1,Rc(i_0; j_0),Rc(i_1; j_1)'
  ),
  'swap-copy-copy'
);
hop(
  cur.replace(
    'i \\Oc i_1,j \\Oc j_1,Rc(i_0; j_0),Rc(i_1; j_1)',
    'i \\Oc i_1,Rc(i_0; j_0),j \\Oc j_1,Rc(i_1; j_1)'
  ),
  'rc-16'
);
hop(
  cur.replace(
    'i \\Oc i_1,Rc(i_0; j_0),j \\Oc j_1,Rc(i_1; j_1)',
    'Rc(i_0; j_0),i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1)'
  ),
  'rc-16'
);

// Os redistrib: factor i0,j0 Os out of nested Pe
hop(
  cur.replace(
    '\\Bb{i_1 \\Pe j_1}{,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,\\Tc c_1,}{,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,\\Tc c_3,}',
    'i_0 \\Os,j_0 \\Os,\\Bb{i_1 \\Pe j_1}{,i_1 \\Os,j_1 \\Os,\\Tc c_1,}{,i_1 \\Os,j_1 \\Os,\\Tc c_3,}'
  ),
  'derived'
);
// Also need outer true arm to have i0 Os,j0 Os before nested — the replace puts them inside outer true arm before nested Bb. Check false arm still has all 4 Os.
console.log('after redistrib', cur);

// ---- push into Bb (apply-ch19-128-push / 128ao) ----
const Rpush = ensure(
  r`,i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), \Bb{if(i_0 \Pe j_0)}{, i_0 \Os, j_0 \Os, i \Oc i_1 , j \Oc j_1, Rc(i_1; j_1), \Bb{if(i_1 \Pe j_1)}{, i_1 \Os, j_1 \Os, \Tc c_1, }{, i_1 \Os, j_1 \Os, \Tc c_3,},}{, i_0 \Os, j_0 \Os, i \Oc i_1 , j \Oc j_1, Rc(i_1; j_1), i_1 \Os, j_1 \Os, \Tc c_2, },`
);

// f1: factor Os out of Bb (inverse of dist)
hop(
  cur.replace(
    '\\Bb{i_0 \\Pe j_0}{,i_0 \\Os,j_0 \\Os,\\Bb{i_1 \\Pe j_1}{,i_1 \\Os,j_1 \\Os,\\Tc c_1,}{,i_1 \\Os,j_1 \\Os,\\Tc c_3,},}{,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,\\Tc c_2,}',
    'i_0 \\Os,j_0 \\Os,\\Bb{i_0 \\Pe j_0}{,\\Bb{i_1 \\Pe j_1}{,i_1 \\Os,j_1 \\Os,\\Tc c_1,}{,i_1 \\Os,j_1 \\Os,\\Tc c_3,},}{,i_1 \\Os,j_1 \\Os,\\Tc c_2,}'
  ),
  'derived'
);

hop(cur.replace('Rc(i_1; j_1),i_0 \\Os,', 'i_0 \\Os,Rc(i_1; j_1),'), 'rc-20');
hop(cur.replace('Rc(i_1; j_1),j_0 \\Os,', 'j_0 \\Os,Rc(i_1; j_1),'), 'rc-20');
hop(cur.replace('j \\Oc j_1,i_0 \\Os,', 'i_0 \\Os,j \\Oc j_1,'), 'swap-copy-release');
hop(cur.replace('j \\Oc j_1,j_0 \\Os,', 'j_0 \\Os,j \\Oc j_1,'), 'swap-copy-release');
hop(cur.replace('i \\Oc i_1,i_0 \\Os,', 'i_0 \\Os,i \\Oc i_1,'), 'swap-copy-release');
hop(cur.replace('i \\Oc i_1,j_0 \\Os,', 'j_0 \\Os,i \\Oc i_1,'), 'swap-copy-release');

hop(
  cur
    .replace(
      'i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1),\\Bb{i_0 \\Pe j_0}{,\\Bb{i_1 \\Pe j_1}',
      'i \\Oc i_1,j \\Oc j_1,\\Bb{i_0 \\Pe j_0}{,Rc(i_1; j_1),\\Bb{i_1 \\Pe j_1}'
    )
    .replace('{,i_1 \\Os,j_1 \\Os,\\Tc c_2,}', '{,Rc(i_1; j_1),i_1 \\Os,j_1 \\Os,\\Tc c_2,}'),
  'rc-21'
);
hop(
  cur
    .replace(
      'i \\Oc i_1,j \\Oc j_1,\\Bb{i_0 \\Pe j_0}{,Rc(i_1; j_1),\\Bb{i_1 \\Pe j_1}',
      'i \\Oc i_1,\\Bb{i_0 \\Pe j_0}{,j \\Oc j_1,Rc(i_1; j_1),\\Bb{i_1 \\Pe j_1}'
    )
    .replace(
      '{,Rc(i_1; j_1),i_1 \\Os,j_1 \\Os,\\Tc c_2,}',
      '{,j \\Oc j_1,Rc(i_1; j_1),i_1 \\Os,j_1 \\Os,\\Tc c_2,}'
    ),
  'swap-copy-branch'
);
hop(
  cur
    .replace(
      'i_0 \\Os,j_0 \\Os,i \\Oc i_1,\\Bb{i_0 \\Pe j_0}{,j \\Oc j_1,Rc(i_1; j_1),\\Bb{i_1 \\Pe j_1}',
      'i_0 \\Os,j_0 \\Os,\\Bb{i_0 \\Pe j_0}{,i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1),\\Bb{i_1 \\Pe j_1}'
    )
    .replace(
      '{,j \\Oc j_1,Rc(i_1; j_1),i_1 \\Os,j_1 \\Os,\\Tc c_2,}',
      '{,i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1),i_1 \\Os,j_1 \\Os,\\Tc c_2,}'
    ),
  'swap-copy-branch'
);
hop(
  cur.replace(
    'i_0 \\Os,j_0 \\Os,\\Bb{i_0 \\Pe j_0}{,i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1),\\Bb{i_1 \\Pe j_1}{,i_1 \\Os,j_1 \\Os,\\Tc c_1,}{,i_1 \\Os,j_1 \\Os,\\Tc c_3,},}{,i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1),i_1 \\Os,j_1 \\Os,\\Tc c_2,}',
    '\\Bb{i_0 \\Pe j_0}{,i_0 \\Os,j_0 \\Os,i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1),\\Bb{i_1 \\Pe j_1}{,i_1 \\Os,j_1 \\Os,\\Tc c_1,}{,i_1 \\Os,j_1 \\Os,\\Tc c_3,},}{,i_0 \\Os,j_0 \\Os,i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1),i_1 \\Os,j_1 \\Os,\\Tc c_2,}'
  ),
  'derived'
);

console.log('push eq Rpush?', ensure(cur) === Rpush);
console.log('cur', cur);

// ---- Pne fold (probe-ch19-128ap) ----
// True arm: fold i Oc i1, j Oc j1, Rc, Bb{i1 Pe j1}{i1 Os,j1 Os,c1}{...c3} → Bb{i Pne j}{c1}{c3}
const Lfold = cur;
const m1 = Lfold.replace(
  'i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1),\\Bb{i_1 \\Pe j_1}{,i_1 \\Os,j_1 \\Os,\\Tc c_1,}{,i_1 \\Os,j_1 \\Os,\\Tc c_3,}',
  '\\Bb{i \\Pne j}{,\\Tc c_1,}{,\\Tc c_3,}'
);
hop(m1, 'thm0-fold');
const m2 = cur.replace(
  'i \\Oc i_1,j \\Oc j_1,Rc(i_1; j_1),i_1 \\Os,j_1 \\Os,\\Tc c_2,',
  '\\Tc c_2,'
);
hop(m2, 'rc-10-fold');
const final = ensure(r`,\Bb{if(i \Pne j)}{,\Bb{if(i \Pne j)}{,\Tc c_1,}{,\Tc c_3,},}{,\Tc c_2,},`);
// After folds we still have outer i Oc i0, j Oc j0, Rc0, Bb{i0 Pe}{i0 Os,j0 Os, Bb{i Pne}{c1}{c3}}{i0 Os,j0 Os, c2}
// Need fold outer too via thm0
hop(
  cur.replace(
    'i \\Oc i_0,j \\Oc j_0,Rc(i_0; j_0),\\Bb{i_0 \\Pe j_0}{,i_0 \\Os,j_0 \\Os,\\Bb{i \\Pne j}{,\\Tc c_1,}{,\\Tc c_3,},}{,i_0 \\Os,j_0 \\Os,\\Tc c_2,}',
    '\\Bb{i \\Pne j}{,\\Bb{i \\Pne j}{,\\Tc c_1,}{,\\Tc c_3,},}{,\\Tc c_2,}'
  ),
  'thm0-outer'
);

console.log('final eq?', ensure(cur) === final);
console.log('n=', path.length);
const f = checkPath(128, path, null, false);
console.log(f < 0 ? 'FULL PATH OK' : 'FAIL@' + f);

fs.writeFileSync('engine/scripts/out/ch19-128-path-full.json', JSON.stringify(path));
console.log('wrote full path');
