import { just, ensure, stepsFor, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const s = stepsFor(154, 'flat').map((x) => ensure(x));
console.log('n', s.length);

function checkPair(label: string, a: string, b: string): boolean {
  if (fingerprint(a) === fingerprint(b)) {
    console.log(`OK  ${label}: identity`);
    return true;
  }
  if (matchesDerivedBbTransition(a, b)) {
    console.log(`OK  ${label}: derived`);
    return true;
  }
  const t0 = Date.now();
  const j = just(154, a, b);
  console.log(`${j ? 'OK ' : 'FAIL'} ${label}: ${j ?? 'no'} (${Date.now() - t0}ms)`);
  return !!j;
}

checkPair('35to36', s[35]!, s[36]!);
checkPair('36to37', s[36]!, s[37]!);

let cur = s[33]!;
const labels: string[] = [];
const steps: string[] = [cur];
function hop(label: string, from: string, to: string) {
  if (!cur.includes(from)) {
    console.log('MISSING', label);
    console.log(fingerprint(cur));
    process.exit(1);
  }
  const n = cur.replace(from, to);
  if (n === cur) {
    console.log('NOCHANGE', label);
    process.exit(1);
  }
  cur = n;
  labels.push(label);
  steps.push(cur);
}

hop('add jPs', 'j \\Oc j_0,m \\Oc m_0', 'j \\Oc j_0,j \\Ps j_0,m \\Oc m_0');
hop('add iPs', 'i \\Oc i_1,j \\Oc j_0', 'i \\Oc i_1,i \\Ps i_1,j \\Oc j_0');
hop('pne past m1', 'm \\Oc m_1,i_1 \\Pne j_0', 'i_1 \\Pne j_0,m \\Oc m_1');
hop('pne past m0', 'm \\Oc m_0,i_1 \\Pne j_0', 'i_1 \\Pne j_0,m \\Oc m_0');
hop('sym1', 'j \\Ps j_0,i_1 \\Pne j_0', 'j \\Ps j_0,j_0 \\Pne i_1');
hop('152', 'j \\Ps j_0,j_0 \\Pne i_1', 'j \\Ps j_0,j \\Pne i_1');
hop('sym2', 'j \\Ps j_0,j \\Pne i_1', 'j \\Ps j_0,i_1 \\Pne j');
hop('pne past jPs', 'j \\Ps j_0,i_1 \\Pne j', 'i_1 \\Pne j,j \\Ps j_0');
hop('pne past jOc', 'j \\Oc j_0,i_1 \\Pne j', 'i_1 \\Pne j,j \\Oc j_0');
hop('to i Pne', 'i \\Ps i_1,i_1 \\Pne j', 'i \\Ps i_1,i \\Pne j');
hop('drop jPs', 'j \\Oc j_0,j \\Ps j_0,', 'j \\Oc j_0,');
hop('drop iPs', 'i \\Oc i_1,i \\Ps i_1,', 'i \\Oc i_1,');
hop('add mPs', 'm \\Oc m_0,m \\Oc m_1,m_0 \\Pne m_1', 'm \\Oc m_0,m \\Oc m_1,m_0 \\Ps m_1,m_0 \\Pne m_1');
hop('drop mPne', 'm_0 \\Ps m_1,m_0 \\Pne m_1', 'm_0 \\Ps m_1');
hop('drop mPs', 'm \\Oc m_0,m \\Oc m_1,m_0 \\Ps m_1,', 'm \\Oc m_0,m \\Oc m_1,');

// Factor the two leading Os out of both arms, false arm keeps a leading comma like step 35.
const bbFrom = cur.slice(cur.indexOf('\\Bb{i_1 \\Pe m_1}'));
console.log('bbFrom', bbFrom);
const bbTo =
  'j_0 \\Os,m_0 \\Os,\\Bb{i_1 \\Pe m_1}{,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{,i_1 \\Os,m_1 \\Os,\\Tc c_2,}';
hop('factor', bbFrom, bbTo);

const reorder: Array<[string, string, string]> = [
  ['iPne front', 'i \\Oc i_1,i \\Pne j', 'i \\Pne j,i \\Oc i_1'],
  ['iOc/jOc', 'i \\Oc i_1,j \\Oc j_0', 'j \\Oc j_0,i \\Oc i_1'],
  ['iOc/m0', 'i \\Oc i_1,m \\Oc m_0', 'm \\Oc m_0,i \\Oc i_1'],
  ['iOc/m1', 'i \\Oc i_1,m \\Oc m_1', 'm \\Oc m_1,i \\Oc i_1'],
  ['iOc/Rj', 'i \\Oc i_1,Rc(j_0;m_0)', 'Rc(j_0;m_0),i \\Oc i_1'],
  ['iOc/Ri', 'i \\Oc i_1,Rc(i_1;m_1)', 'Rc(i_1;m_1),i \\Oc i_1'],
  ['iOc/jOs', 'i \\Oc i_1,j_0 \\Os', 'j_0 \\Os,i \\Oc i_1'],
  ['iOc/mOs', 'i \\Oc i_1,m_0 \\Os', 'm_0 \\Os,i \\Oc i_1'],
  ['m1/Rj', 'm \\Oc m_1,Rc(j_0;m_0)', 'Rc(j_0;m_0),m \\Oc m_1'],
  ['m1/Ri', 'm \\Oc m_1,Rc(i_1;m_1)', 'Rc(i_1;m_1),m \\Oc m_1'],
  ['m1/jOs', 'm \\Oc m_1,j_0 \\Os', 'j_0 \\Os,m \\Oc m_1'],
  ['m1/mOs', 'm \\Oc m_1,m_0 \\Os', 'm_0 \\Os,m \\Oc m_1'],
  ['m1/iOc', 'm \\Oc m_1,i \\Oc i_1', 'i \\Oc i_1,m \\Oc m_1'],
  ['Ri/jOs', 'Rc(i_1;m_1),j_0 \\Os', 'j_0 \\Os,Rc(i_1;m_1)'],
  ['Ri/mOs', 'Rc(i_1;m_1),m_0 \\Os', 'm_0 \\Os,Rc(i_1;m_1)'],
  ['Ri/iOc', 'Rc(i_1;m_1),i \\Oc i_1', 'i \\Oc i_1,Rc(i_1;m_1)'],
  ['Ri/m1', 'Rc(i_1;m_1),m \\Oc m_1', 'm \\Oc m_1,Rc(i_1;m_1)'],
];
for (const [lab, a, b] of reorder) hop(lab, a, b);

console.log('end==35', fingerprint(cur) === fingerprint(s[35]!));
if (fingerprint(cur) !== fingerprint(s[35]!)) {
  console.log('GOT ', fingerprint(cur));
  console.log('WANT', fingerprint(s[35]!));
}

let ok = true;
for (let i = 0; i < steps.length - 1; i++) {
  if (!checkPair(labels[i] || String(i), steps[i]!, steps[i + 1]!)) ok = false;
}
console.log(ok ? 'CHAIN PASS' : 'CHAIN FAIL');
