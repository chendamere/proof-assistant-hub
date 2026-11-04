import { stepsFor, ensure, fingerprint } from './ch19-lab';
import * as cf from '../src/inferenceRules/caseFocus';

const fns = [
  'matchesCaseFocusOrMerge',
  'matchesBbPsOsRedistribute',
  'matchesObBbOsUnzip',
  'matchesAdjacentCreateBbOsSwap',
  'matchesOsIntoOrFalseArm',
  'matchesNestedNullFocus',
  'matchesCreateSubnodeThroughOr',
  'matchesCreateCopyThroughOr',
  'matchesPsPastUnzippedBb',
  'matchesPeCopyIntoPuFalseArm',
  'matchesPcRightSubstInBb',
  'matchesPsPeCondSubstInBb',
  'matchesPeSubstNestedPuBb',
  'matchesPeDropBothArmsWithWitness',
  'matchesOuterNpuDropFromArm',
  'matchesAtomIntoRelBbTrailing',
  'matchesMergedCreateBbZip',
  'matchesSandwichPeToTrailingOs',
  'matchesPuNpbWitnessFold',
  'matchesCommonArmFactor',
  'matchesBbBinaryCaseProduct',
  'matchesNestedCreateIdFocus',
  'matchesSubnodeCollapseWithArmFactor',
  'matchesPuSandwichNestRedistribute',
  'matchesPeWitnessTcDistribute',
  'matchesDropPeBesideTc',
] as const;

function which(a: string, b: string): string[] {
  const hit: string[] = [];
  for (const n of fns) {
    const f = (cf as unknown as Record<string, (x: string, y: string) => boolean>)[n];
    if (!f) continue;
    try {
      if (f(a, b)) hit.push(n);
    } catch (e) {
      hit.push(n + ' ERR');
    }
  }
  return hit;
}

const s = stepsFor(154, 'flat');
const head = `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1),`;
const bb = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, \\Tc c_2,}`;
const bbI = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,}`;
const bbIM = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_2,}`;
const bbIMc = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_2,}`;

const i1from = ensure(`${head} m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), i_1 \\Os, ${bb}`);
const i1to = ensure(`${head} m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), ${bbI}`);
const m1from = ensure(`${head} j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), m_1 \\Os, ${bbI}`);
const m1syn = ensure(`${head} j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), ${bbIM}`);
const m1c = ensure(`${head} j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), ${bbIMc}`);
const book3 = ensure(s[3]!);

console.log('fp m1syn==book3', fingerprint(m1syn) === fingerprint(book3));
console.log('fp m1c==book3', fingerprint(m1c) === fingerprint(book3));
console.log('i1', which(i1from, i1to).join(',') || 'NONE');
console.log('m1syn', which(m1from, m1syn).join(',') || 'NONE');
console.log('m1book', which(m1from, book3).join(',') || 'NONE');
console.log('m1c', which(m1from, m1c).join(',') || 'NONE');
console.log('book3 fp', fingerprint(book3));
console.log('m1syn fp', fingerprint(m1syn));
