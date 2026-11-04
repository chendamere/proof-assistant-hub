/**
 * Probe thm14 fails: Rc swap, Os reorder in Blb, fold.
 */
import { just, stepsFor, checkPath } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const r = String.raw;

const steps = stepsFor(14, 'flat');
console.log('steps', steps.length);
steps.forEach((s, i) => console.log(`${i}: ${s}`));
console.log('\n--- check ---');
checkPath(14, steps);

// Failing hops from baseline
const fails = [
  {
    step: 2,
    L: r`,j \Oc j_0,i \Oc i_0,Rc(i_0; j_0),\Blb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,}{,i_0 \Os,j_0 \Os,},`,
    R: r`,j \Oc j_0,i \Oc i_0,Rc(j_0,i_0),\Blb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,}{,i_0 \Os,j_0 \Os,},`,
  },
  {
    step: 4,
    L: r`,j \Oc j_0,i \Oc i_0,Rc(j_0,i_0),\Blb{j_0 \Pe i_0}{,i_0 \Os,j_0 \Os,}{,i_0 \Os,j_0 \Os,},`,
    R: r`,j \Oc j_0,i \Oc i_0,Rc(j_0,i_0),\Blb{j_0 \Pe i_0}{,j_0 \Os,i_0 \Os,}{,j_0 \Os,i_0 \Os,},`,
  },
  {
    step: 5,
    L: r`,j \Oc j_0,i \Oc i_0,Rc(j_0,i_0),\Blb{j_0 \Pe i_0}{,j_0 \Os,i_0 \Os,}{,j_0 \Os,i_0 \Os,},`,
    R: r`,\Blb{j \Pne i}{,}{,},`,
  },
];

console.log('\n--- library hints ---');
for (const f of fails) {
  console.log(`\nstep ${f.step}: just=${just(14, f.L, f.R)} derivedBb=${matchesDerivedBbTransition(f.L, f.R)}`);
}

// Rc(i;j) ↔ Rc(j,i) / Rc(j;i) candidates
const cands2 = [
  r`,j \Oc j_0,i \Oc i_0,Rc(j_0; i_0),\Blb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,}{,i_0 \Os,j_0 \Os,},`,
  r`,j \Oc j_0,i \Oc i_0,Rc(i_0, j_0),\Blb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,}{,i_0 \Os,j_0 \Os,},`,
  r`,j \Oc j_0,i \Oc i_0,Rc(j_0;i_0),\Blb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,}{,i_0 \Os,j_0 \Os,},`,
];
console.log('\n--- step2 mids ---');
for (let i = 0; i < cands2.length; i++) {
  const m = cands2[i]!;
  console.log(` cand${i}: L->M=${just(14, fails[0]!.L, m) ?? 'FAIL'} M->R=${just(14, m, fails[0]!.R) ?? 'FAIL'}`);
}

// Os reorder: maybe need one arm at a time
const cands4 = [
  r`,j \Oc j_0,i \Oc i_0,Rc(j_0,i_0),\Blb{j_0 \Pe i_0}{,j_0 \Os,i_0 \Os,}{,i_0 \Os,j_0 \Os,},`,
  r`,j \Oc j_0,i \Oc i_0,Rc(j_0,i_0),\Blb{j_0 \Pe i_0}{,i_0 \Os,j_0 \Os,}{,j_0 \Os,i_0 \Os,},`,
];
console.log('\n--- step4 mids ---');
for (let i = 0; i < cands4.length; i++) {
  const m = cands4[i]!;
  console.log(` cand${i}: L->M=${just(14, fails[1]!.L, m) ?? 'FAIL'} M->R=${just(14, m, fails[1]!.R) ?? 'FAIL'}`);
}
