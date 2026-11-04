import { just, stepsFor, fingerprint, checkPath, ensure } from './ch19-lab';

const s = stepsFor(140, 'flat');
let cur = s[4]!;
const hops: string[] = [cur];
const go = (nxt: string, label: string) => {
  const j = just(140, hops[hops.length - 1]!, nxt);
  console.log(label, j);
  if (!j) throw new Error('FAIL ' + label);
  hops.push(nxt);
  cur = nxt;
};

// inners
go(cur.replace('{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}'), 'dup j');
go(cur.replace('{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}'), '62');
go(cur.replace('{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'), 'ord Pe');
go(cur.replace('{, i_1 \\Pu, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}'), 'dup nPu');
go(cur.replace('{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}', '{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}'), '63');
go(cur.replace('{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'), 'ord nPe');

go(cur.replace('{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}'), 'dup Pe');
go(
  cur.replace(
    '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1, i_1 \\Pe j_1,}',
    '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu, i_1 \\Pe j_1,}'
  ),
  'bub1'
);
go(
  cur.replace(
    '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu, i_1 \\Pe j_1,}',
    '{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'
  ),
  'bub2'
);
go(
  cur.replace(
    '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}',
    '{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'
  ),
  'PeCopy nest else'
);
go(
  cur.replace(
    '\\Bb{if(j_1 \\Pu)}{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pe j_1, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}',
    'i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'
  ),
  'extract nest'
);
go(
  cur.replace(
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu,}',
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}, }{, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1,}'
  ),
  'PeCopy outer'
);

const R = s[5]!;
console.log('before drop ==R?', fingerprint(cur) === fingerprint(R));
console.log('cur', cur);

// try drop methods
const drops = [
  cur.replace('{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}', '{, \\Bb{if(j_1 \\Pu)}'),
  cur.replace(
    '\\Bb{if(i_1 \\Pu)}{, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}',
    '\\Bb{if(i_1 \\Pu)}{, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'
  ),
];
for (const d of drops) {
  console.log('drop try', just(140, cur, d), fingerprint(d) === fingerprint(R));
}

// merge extract+PeCopy outer into one derived? 
// Or drop Pe using witness in then-then (PeDropBothArmsWithWitness)?
console.log(
  'iejr drop with outer Pe Bb',
  just(
    140,
    `, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, X,}, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},`,
    `, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}{, X,}, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},`
  )
);
console.log(
  'bare drop Pe when dup in arm',
  just(
    140,
    `, i_1 \\Pe j_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pe j_1,}{,},`,
    `, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pe j_1,}{,},`
  )
);
console.log(
  '3-iejr',
  just(140, `, i_1 \\Pe j_1,`, `,`)
);
