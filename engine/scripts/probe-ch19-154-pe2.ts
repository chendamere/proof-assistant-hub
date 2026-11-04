import { just, ensure, stepsFor, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const s = stepsFor(154, 'flat').map((x) => ensure(x));

function check(label: string, a: string, b: string): boolean {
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

const a = s[28]!;
const flip1 = a.replace('m_0 \\Pne m_1', 'm_1 \\Pne m_0');
const renamed = flip1.replace('\\Bb{j_0 \\Pe m_0}', '\\Bb{i_1 \\Pe m_1}');
const back = renamed.replace('m_1 \\Pne m_0', 'm_0 \\Pne m_1');
console.log('flip changed', flip1 !== a);
console.log('renamed changed', renamed !== flip1);
console.log('back==s29', fingerprint(back) === fingerprint(s[29]!));
check('flip', a, flip1);
check('rename in context', flip1, renamed);
check('flip back', renamed, back);

// also flip BOTH witnesses then rename
const flipBoth = a.replaceAll('m_0 \\Pne m_1', 'm_1 \\Pne m_0');
const renBoth = flipBoth.replace('\\Bb{j_0 \\Pe m_0}', '\\Bb{i_1 \\Pe m_1}');
check('flip both', a, flipBoth);
check('rename both flipped', flipBoth, renBoth);
console.log('done');
