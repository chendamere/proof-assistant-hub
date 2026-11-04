import { just, ensure, stepsFor, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const s = stepsFor(154, 'flat').map((x) => ensure(x));
console.log('n', s.length);
const i27 = s.findIndex(
  (x) =>
    x.includes('\\Bb{i_1 \\Pu}') &&
    x.includes('\\Bb{j_0 \\Pe m_0}') &&
    (x.match(/i_1 \\Pne j_0/g) || []).length === 1
);
const i30 = s.findIndex(
  (x) =>
    !x.includes('\\Pu') &&
    x.includes('\\Bb{i_1 \\Pe m_1}') &&
    x.includes('m \\Oc m_1') &&
    x.includes('i_1 \\Pne j_0') &&
    x.includes('j_0 \\Os,m_0 \\Os,i_1 \\Os')
);
console.log('i27', i27, 'i30', i30);
if (i27 < 0 || i30 < 0) process.exit(1);
let cur = s[i27]!;
const steps: string[] = [cur];

function hop(label: string, from: string, to: string) {
  if (!cur.includes(from)) {
    console.log('MISSING', label, JSON.stringify(from));
    console.log(cur.slice(0, 400));
    process.exit(1);
  }
  cur = cur.replace(from, to);
  steps.push(cur);
  console.log('built', label);
}

hop('flip', 'm_0 \\Pne m_1', 'm_1 \\Pne m_0');
hop('rcj past m', 'm_1 \\Pne m_0,Rc(j_0;m_0)', 'Rc(j_0;m_0),m_1 \\Pne m_0');
hop('rcj past i', 'i_1 \\Pne j_0,Rc(j_0;m_0)', 'Rc(j_0;m_0),i_1 \\Pne j_0');
hop('rci past m', 'm_1 \\Pne m_0,Rc(i_1;m_1)', 'Rc(i_1;m_1),m_1 \\Pne m_0');
hop('rci past i', 'i_1 \\Pne j_0,Rc(i_1;m_1)', 'Rc(i_1;m_1),i_1 \\Pne j_0');
hop('rename', '\\Bb{j_0 \\Pe m_0}', '\\Bb{i_1 \\Pe m_1}');
hop('unflip', 'm_1 \\Pne m_0', 'm_0 \\Pne m_1');
hop('pne i past rci', 'Rc(i_1;m_1),i_1 \\Pne j_0', 'i_1 \\Pne j_0,Rc(i_1;m_1)');
hop('pne i past rcj', 'Rc(j_0;m_0),i_1 \\Pne j_0', 'i_1 \\Pne j_0,Rc(j_0;m_0)');
hop('pne m past rci', 'Rc(i_1;m_1),m_0 \\Pne m_1', 'm_0 \\Pne m_1,Rc(i_1;m_1)');
hop('pne m past rcj', 'Rc(j_0;m_0),m_0 \\Pne m_1', 'm_0 \\Pne m_1,Rc(j_0;m_0)');

const pu = '\\Bb{i_1 \\Pu}{,}{,m_1 \\Pu,},';
hop('drop pu', pu, '');
console.log('end==target', fingerprint(cur) === fingerprint(s[i30]!));
if (fingerprint(cur) !== fingerprint(s[i30]!)) {
  console.log('GOT ', fingerprint(cur));
  console.log('WANT', fingerprint(s[i30]!));
}

function check(i: number) {
  const a = steps[i]!;
  const b = steps[i + 1]!;
  if (fingerprint(a) === fingerprint(b)) {
    console.log(`OK  ${i}: identity`);
    return;
  }
  if (matchesDerivedBbTransition(a, b)) {
    console.log(`OK  ${i}: derived`);
    return;
  }
  const t0 = Date.now();
  const j = just(154, a, b);
  console.log(`${j ? 'OK ' : 'FAIL'} ${i}: ${j ?? 'no'} (${Date.now() - t0}ms)`);
}
for (let i = 0; i < steps.length - 1; i++) check(i);
console.log('done');
