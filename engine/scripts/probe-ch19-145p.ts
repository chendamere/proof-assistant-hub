import { just, ensure, stepsFor } from './ch19-lab';
import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';

const r = String.raw;
const s = stepsFor(145, 'flat');

const after33 = ensure(
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
);

// Search rules with Ps and Op
const all = [...axioms, ...definitions, ...theorems];
const hits = all.filter(
  (t) =>
    (t.leftSide.includes('\\Ps') || t.rightSide.includes('\\Ps')) &&
    (t.leftSide.includes('\\Op') || t.rightSide.includes('\\Op'))
);
console.log('Ps+Op rules', hits.length);
for (const t of hits.slice(0, 40)) {
  console.log(t.id);
  console.log(' ', t.leftSide, '⟺', t.rightSide);
}

// Also try Op left past Ps from after33
console.log('\nOp past Ps:');
const cands = [
  // i1 Op left past both Ps? 
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, j \Ps j_1, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j_1 \Op, j \Op, j \Ps j_1, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  // zip: Ps Op -> Op Ps per side
  r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
];
for (let i = 0; i < cands.length; i++) {
  console.log(`c${i}`, just(145, after33, ensure(cands[i]!)) ?? 'FAIL');
}

// From n1 mid for 9->10: i Ps i1, i nPu → need transfer to i1 nPu
const mid9 = ensure(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`
);
console.log('\nfrom mid9 (nPu next to Ps):');
const nCands = [
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, i \Ps i_1, j \nPu, j \Ps j_1, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  // identical-81 style: i Ps i1, i nPu → i Ps i1, i1 nPu
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
];
for (let i = 0; i < nCands.length; i++) {
  console.log(`n${i}`, just(145, mid9, ensure(nCands[i]!)) ?? 'FAIL');
}

const id81 = all.filter((t) => t.id.includes('identical-node-comparison-81') || t.id.includes('-81-'));
console.log('\nid81', id81.map((t) => `${t.id}: ${t.leftSide} ⟺ ${t.rightSide}`));
const idNu = all.filter(
  (t) =>
    t.id.includes('identical') &&
    (t.leftSide.includes('\\nPu') || t.rightSide.includes('\\nPu')) &&
    (t.leftSide.includes('\\Ps') || t.rightSide.includes('\\Ps'))
);
console.log('\nPs+nPu identical:', idNu.length);
for (const t of idNu.slice(0, 20)) console.log(t.id, t.leftSide, '⟺', t.rightSide);
