/** Emit validated \Rq lines for thm 154. No just() calls. */
import { ensure, stepsFor, fingerprint } from './ch19-lab';

const s = stepsFor(154, 'flat').map((x) => ensure(x));

function tex(expr: string): string {
  let t = expr.trim();
  if (t.startsWith(',')) t = t.slice(1);
  if (t.endsWith(',')) t = t.slice(0, -1);
  return `\\Rq,${t},\\\\\\`;
}

function run(start: string, hops: Array<[string, string]>, end: string): string[] {
  let cur = start;
  const mids: string[] = [];
  for (const [from, to] of hops) {
    if (!cur.includes(from)) throw new Error('missing ' + from + ' in ' + fingerprint(cur));
    cur = cur.replace(from, to);
    mids.push(cur);
  }
  if (fingerprint(cur) !== fingerprint(end)) {
    console.error('END MISMATCH');
    console.error('GOT ', fingerprint(cur));
    console.error('WANT', fingerprint(end));
    throw new Error('end');
  }
  // drop the last, which equals the existing target step
  mids.pop();
  return mids.map(tex);
}

const iJps = s.findIndex((x) => x.includes('j \\Ps j_0,i_1 \\Pne j,') && x.includes('\\Bb{j_0 \\Pe m_0}'));
const iAfter24 = s.findIndex((x) => x.includes('j \\Ps j_0,i_1 \\Pne j_0,') && x.includes('\\Bb{j_0 \\Pe m_0}'));
const iAfter25 = s.findIndex(
  (x) =>
    x.includes('m \\Oc m_0,m \\Oc m_1,i_1 \\Pne j_0,') &&
    !x.includes('\\Ps') &&
    !x.includes('\\Pu') &&
    x.includes('\\Bb{j_0 \\Pe m_0}')
);
const iPu = s.findIndex((x) => x.includes('\\Bb{i_1 \\Pu}') && (x.match(/i_1 \\Pne j_0/g) || []).length === 1);
const iClean = s.findIndex(
  (x) =>
    !x.includes('\\Pu') &&
    x.includes('\\Bb{i_1 \\Pe m_1}') &&
    x.includes('j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os')
);
const iFact = s.findIndex((x) => x.includes('j_0 \\Os,m_0 \\Os,i \\Oc i_1,m \\Oc m_1'));
console.log('idx', { iJps, iAfter24, iAfter25, iPu, iClean, iFact });

const bbKeep = ''; // hops below only touch atoms; Bb stays inside the string

const h24 = run(
  s[iJps]!,
  [
    ['j \\Ps j_0,i_1 \\Pne j', 'j \\Ps j_0,j \\Pne i_1'],
    ['j \\Ps j_0,j \\Pne i_1', 'j \\Ps j_0,j_0 \\Pne i_1'],
    ['j \\Ps j_0,j_0 \\Pne i_1', 'j \\Ps j_0,i_1 \\Pne j_0'],
  ],
  s[iAfter24]!
);
const h25 = run(
  s[iAfter24]!,
  [
    ['j \\Oc j_0,j \\Ps j_0,', 'j \\Oc j_0,'],
    ['j \\Oc j_0,i_1 \\Pne j_0,m \\Oc m_0', 'j \\Oc j_0,m \\Oc m_0,i_1 \\Pne j_0'],
    ['i_1 \\Pne j_0,m \\Oc m_1', 'm \\Oc m_1,i_1 \\Pne j_0'],
  ],
  s[iAfter25]!
);

const to30hops: Array<[string, string]> = [
  ['m_0 \\Pne m_1', 'm_1 \\Pne m_0'],
  ['m_1 \\Pne m_0,Rc(j_0;m_0)', 'Rc(j_0;m_0),m_1 \\Pne m_0'],
  ['i_1 \\Pne j_0,Rc(j_0;m_0)', 'Rc(j_0;m_0),i_1 \\Pne j_0'],
  ['m_1 \\Pne m_0,Rc(i_1;m_1)', 'Rc(i_1;m_1),m_1 \\Pne m_0'],
  ['i_1 \\Pne j_0,Rc(i_1;m_1)', 'Rc(i_1;m_1),i_1 \\Pne j_0'],
  ['\\Bb{j_0 \\Pe m_0}', '\\Bb{i_1 \\Pe m_1}'],
  ['m_1 \\Pne m_0', 'm_0 \\Pne m_1'],
  ['Rc(i_1;m_1),i_1 \\Pne j_0', 'i_1 \\Pne j_0,Rc(i_1;m_1)'],
  ['Rc(j_0;m_0),i_1 \\Pne j_0', 'i_1 \\Pne j_0,Rc(j_0;m_0)'],
  ['Rc(i_1;m_1),m_0 \\Pne m_1', 'm_0 \\Pne m_1,Rc(i_1;m_1)'],
  ['Rc(j_0;m_0),m_0 \\Pne m_1', 'm_0 \\Pne m_1,Rc(j_0;m_0)'],
  ['\\Bb{i_1 \\Pu}{,}{,m_1 \\Pu,},', ''],
];
const to30 = run(s[iPu]!, to30hops, s[iClean]!);

let cur = s[iClean]!;
const to35hops: Array<[string, string]> = [
  ['j \\Oc j_0,m \\Oc m_0', 'j \\Oc j_0,j \\Ps j_0,m \\Oc m_0'],
  ['i \\Oc i_1,j \\Oc j_0', 'i \\Oc i_1,i \\Ps i_1,j \\Oc j_0'],
  ['m \\Oc m_1,i_1 \\Pne j_0', 'i_1 \\Pne j_0,m \\Oc m_1'],
  ['m \\Oc m_0,i_1 \\Pne j_0', 'i_1 \\Pne j_0,m \\Oc m_0'],
  ['j \\Ps j_0,i_1 \\Pne j_0', 'j \\Ps j_0,j_0 \\Pne i_1'],
  ['j \\Ps j_0,j_0 \\Pne i_1', 'j \\Ps j_0,j \\Pne i_1'],
  ['j \\Ps j_0,j \\Pne i_1', 'j \\Ps j_0,i_1 \\Pne j'],
  ['j \\Ps j_0,i_1 \\Pne j', 'i_1 \\Pne j,j \\Ps j_0'],
  ['j \\Oc j_0,i_1 \\Pne j', 'i_1 \\Pne j,j \\Oc j_0'],
  ['i \\Ps i_1,i_1 \\Pne j', 'i \\Ps i_1,i \\Pne j'],
  ['j \\Oc j_0,j \\Ps j_0,', 'j \\Oc j_0,'],
  ['i \\Oc i_1,i \\Ps i_1,', 'i \\Oc i_1,'],
  ['m \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1', 'm \\Oc m_0,m \\Oc m_1,m_0 \\Ps m_1,m_0 \\Pne m_1'],
  ['m_0 \\Ps m_1,m_0 \\Pne m_1', 'm_0 \\Ps m_1'],
  ['m \\Oc m_0,m \\Oc m_1,m_0 \\Ps m_1,', 'm \\Oc m_0,m \\Oc m_1,'],
];
const preFactor: string[] = [];
for (const [a, b] of to35hops) {
  if (!cur.includes(a)) throw new Error('missing35 ' + a);
  cur = cur.replace(a, b);
  preFactor.push(cur);
}
const bbFrom = cur.slice(cur.indexOf('\\Bb{i_1 \\Pe m_1}'));
const bbTo =
  'j_0 \\Os,m_0 \\Os,\\Bb{i_1 \\Pe m_1}{,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{,i_1 \\Os,m_1 \\Os,\\Tc c_2,}';
cur = cur.replace(bbFrom, bbTo);
preFactor.push(cur);
const reorder: Array<[string, string]> = [
  ['i \\Oc i_1,i \\Pne j', 'i \\Pne j,i \\Oc i_1'],
  ['i \\Oc i_1,j \\Oc j_0', 'j \\Oc j_0,i \\Oc i_1'],
  ['i \\Oc i_1,m \\Oc m_0', 'm \\Oc m_0,i \\Oc i_1'],
  ['i \\Oc i_1,m \\Oc m_1', 'm \\Oc m_1,i \\Oc i_1'],
  ['i \\Oc i_1,Rc(j_0;m_0)', 'Rc(j_0;m_0),i \\Oc i_1'],
  ['i \\Oc i_1,Rc(i_1;m_1)', 'Rc(i_1;m_1),i \\Oc i_1'],
  ['i \\Oc i_1,j_0 \\Os', 'j_0 \\Os,i \\Oc i_1'],
  ['i \\Oc i_1,m_0 \\Os', 'm_0 \\Os,i \\Oc i_1'],
  ['m \\Oc m_1,Rc(j_0;m_0)', 'Rc(j_0;m_0),m \\Oc m_1'],
  ['m \\Oc m_1,Rc(i_1;m_1)', 'Rc(i_1;m_1),m \\Oc m_1'],
  ['m \\Oc m_1,j_0 \\Os', 'j_0 \\Os,m \\Oc m_1'],
  ['m \\Oc m_1,m_0 \\Os', 'm_0 \\Os,m \\Oc m_1'],
  ['m \\Oc m_1,i \\Oc i_1', 'i \\Oc i_1,m \\Oc m_1'],
  ['Rc(i_1;m_1),j_0 \\Os', 'j_0 \\Os,Rc(i_1;m_1)'],
  ['Rc(i_1;m_1),m_0 \\Os', 'm_0 \\Os,Rc(i_1;m_1)'],
  ['Rc(i_1;m_1),i \\Oc i_1', 'i \\Oc i_1,Rc(i_1;m_1)'],
  ['Rc(i_1;m_1),m \\Oc m_1', 'm \\Oc m_1,Rc(i_1;m_1)'],
];
for (const [a, b] of reorder) {
  if (!cur.includes(a)) throw new Error('missing re ' + a + ' :: ' + fingerprint(cur));
  cur = cur.replace(a, b);
  preFactor.push(cur);
}
if (fingerprint(cur) !== fingerprint(s[iFact]!)) {
  console.error('35 mismatch');
  console.error(fingerprint(cur));
  console.error(fingerprint(s[iFact]!));
  throw new Error('35');
}
preFactor.pop();

console.log('\n===== H24 =====');
console.log(h24.join('\n'));
console.log('\n===== H25 =====');
console.log(h25.join('\n'));
console.log('\n===== TO30 =====');
console.log(to30.join('\n'));
console.log('\n===== TO35 count', preFactor.length);
console.log(preFactor.map(tex).join('\n'));
void bbKeep;
