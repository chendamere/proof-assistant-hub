/**
 * Probe late FAIL hops for thm145 (17->19 drop Os / fold Oc).
 */
import { stepsFor, just, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');
console.log('n', s.length);
for (let i = 0; i < s.length - 1; i++) {
  const j = just(145, s[i]!, s[i + 1]!);
  console.log(`${i}->${i + 1}: ${j ?? 'FAIL'}`);
}

const S17 = s[17]!;
const S18 = s[18]!;
const S19 = s[19]!;

console.log('\n=== S17 ===\n', ensure(S17));
console.log('\n=== S18 ===\n', ensure(S18));
console.log('\n=== S19 ===\n', ensure(S19));

// 18->19: drop Oc/Os/Op copies — try one Os at a time then fold
console.log('\n=== 18->19 candidates ===');
const m18a = ensure(
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`
);
console.log('drop i1 Os', just(145, S18, m18a));

const m18b = ensure(
  r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Op, i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`
);
console.log('drop j1 Os', just(145, S18, m18b));

const m18c = ensure(
  r`,i \Oc i_1, i_1 \Os, j \Oc j_1, j_1 \Op, j_1 \Os, i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`
);
console.log('drop i1 Op', just(145, S18, m18c));

// rearrange then drop
const m18d = ensure(
  r`,i \Oc i_1, i_1 \Os, i_1 \Op, j \Oc j_1, j_1 \Os, j_1 \Op, i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`
);
console.log('swap Op/Os pairs', just(145, S18, m18d));

const m18e = ensure(
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, j_1 \Op, j_1 \Os, i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`
);
console.log('bubble Oc together', just(145, S18, m18e));

// maybe need Ps first? Or use create-copy reverse with both Os adjacent to Oc
const m18f = ensure(
  r`,i \Pne j, i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu,`
);
console.log('Pne front', just(145, S18, m18f));

// try dropping both Oc blocks via create-copy reverse like thm that folds Oc Os
const m18g = ensure(r`,i \Oc i_1, i_1 \Os, j \Oc j_1, j_1 \Os, i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`);
console.log('drop both Op on copies', just(145, S18, m18g));

// Check 17->18
console.log('\n=== 17->18 candidates ===');
const m17a = ensure(
  r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Pne j, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`
);
console.log('Op next to Oc', just(145, S17, m17a));

const m17b = ensure(
  r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Op, j_1 \Os, i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`
);
console.log('direct to S18', just(145, S17, m17b));

const m17c = ensure(
  r`,i \Oc i_1, i_1 \Os, j \Oc j_1, j_1 \Os, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu,`
);
console.log('Os next to Oc', just(145, S17, m17c));

const m17d = ensure(
  r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, i \Pne j, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, j_1 \Os,`
);
console.log('i side first', just(145, S17, m17d));
