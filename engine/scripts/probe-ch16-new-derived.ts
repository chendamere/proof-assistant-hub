import fs from 'fs';
import { normalizeSpacing, stripDisplayIfConditions } from '../src/inferenceRules/utils';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';
import {
  matchesDerivedBbTransition,
  matchesCommonArmFactor,
  matchesBbBinaryCaseProduct,
  matchesNestedCreateIdFocus,
  matchesSubnodeCollapseWithArmFactor,
} from '../src/inferenceRules/caseFocus';

function ensure(s: string) {
  let t = normalizeSpacing(fromOperatorFirst(stripDisplayIfConditions(s))).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;

function chunksOf(key: string) {
  const steps = table[key]!;
  const chunks: string[][] = [[]];
  for (const st of steps) {
    const n = normalizeSpacing(st);
    if (n === ',' || n === '') {
      if (chunks[chunks.length - 1]!.length) chunks.push([]);
      continue;
    }
    chunks[chunks.length - 1]!.push(st);
  }
  return chunks.filter((c) => c.length >= 2);
}

function report(label: string, a: string, b: string) {
  const A = ensure(a);
  const B = ensure(b);
  const flags = [
    ['commonArm', matchesCommonArmFactor(A, B)],
    ['caseProduct', matchesBbBinaryCaseProduct(A, B)],
    ['createIdFocus', matchesNestedCreateIdFocus(A, B)],
    ['subnodeFold', matchesSubnodeCollapseWithArmFactor(A, B)],
    ['anyDerived', matchesDerivedBbTransition(A, B)],
  ];
  console.log(
    label,
    flags.map(([n, v]) => `${n}=${v}`).join(' ')
  );
}

const k122 = Object.keys(table).find((k) => k.includes('Subnode::122::'))!;
const f1 = chunksOf(k122)[1]!;
for (const i of [45, 47, 49, 51, 52]) {
  report(`122 f1 ${i}->${i + 1}`, f1[i]!, f1[i + 1]!);
}

const k23 = Object.keys(table).find((k) => k.includes('Subnode::23::'))!;
const s23 = table[k23]!;
for (const i of [0, 1, 3, 4]) {
  report(`23 ${i}->${i + 1}`, s23[i]!, s23[i + 1]!);
}

// Specific mid for 23: S1→mid1a
const mid1a = ensure(
  `,\\Bb{i \\Pu}{,i \\Od s_1,}{,i \\Ob t_1,\\Bb{t_1 \\Pc j}{,\\Ot s_1,}{,i \\Od s_1,},t_1 \\Os,},\\Bb{m \\Pu}{,m \\Od s_2,}{,m \\Ob t_2,\\Bb{t_2 \\Pc n}{,\\Ot s_2,}{,m \\Od s_2,},t_2 \\Os,},\\Bb{s_1 \\Pu}{,s_1 \\Os,\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_1,}{,s_2 \\Os,\\Tc c_2,},}{,s_1 \\Os,\\Bb{s_2 \\Pu}{,s_2 \\Os,\\Tc c_3,}{,s_2 \\Os,\\Tc c_4,},},`
);
report('23 S1→mid1a', s23[1]!, mid1a);
report('23 mid1a→S2', mid1a, s23[2]!);
