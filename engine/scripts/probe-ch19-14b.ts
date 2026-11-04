/**
 * Thm14 with Rc semicolon form instead of comma.
 */
import { just, checkPath } from './ch19-lab';

const r = String.raw;
const path = [
  r`, \Blb{if(i \Pne j)}{,}{,},`,
  r`,i \Oc i_0, j \Oc j_0, Rc(i_0; j_0), \Blb{if(i_0 \Pe j_0)}{,i_0 \Os, j_0 \Os, }{, i_0 \Os, j_0 \Os, },`,
  r`,j \Oc j_0, i \Oc i_0, Rc(i_0; j_0), \Blb{if(i_0 \Pe j_0)}{,i_0 \Os, j_0 \Os, }{, i_0 \Os, j_0 \Os, },`,
  r`,j \Oc j_0, i \Oc i_0, Rc(j_0; i_0), \Blb{if(i_0 \Pe j_0)}{,i_0 \Os, j_0 \Os, }{, i_0 \Os, j_0 \Os, },`,
  r`,j \Oc j_0, i \Oc i_0, Rc(j_0; i_0), \Blb{if(j_0 \Pe i_0)}{,i_0 \Os, j_0 \Os, }{, i_0 \Os, j_0 \Os, },`,
  r`,j \Oc j_0, i \Oc i_0, Rc(j_0; i_0), \Blb{if(j_0 \Pe i_0)}{,j_0 \Os, i_0 \Os, }{, j_0 \Os, i_0 \Os, },`,
  r`,\Blb{if(j \Pne i)}{,}{,},`,
];

console.log('semicolon Rc path:');
checkPath(14, path);

// Os one-arm-at-a-time with semicolon
const L4 = path[4]!;
const midT = r`,j \Oc j_0, i \Oc i_0, Rc(j_0; i_0), \Blb{if(j_0 \Pe i_0)}{,j_0 \Os, i_0 \Os, }{, i_0 \Os, j_0 \Os, },`;
const midF = r`,j \Oc j_0, i \Oc i_0, Rc(j_0; i_0), \Blb{if(j_0 \Pe i_0)}{,i_0 \Os, j_0 \Os, }{, j_0 \Os, i_0 \Os, },`;
const R4 = path[5]!;
console.log('\nOs reorder:');
console.log('L→midT', just(14, L4, midT));
console.log('midT→R', just(14, midT, R4));
console.log('L→midF', just(14, L4, midF));
console.log('midF→R', just(14, midF, R4));
console.log('L→R', just(14, L4, R4));

// Pe condition flip
console.log('\nPe flip 3→4:', just(14, path[3]!, path[4]!));

// fold
console.log('fold 5→6:', just(14, path[5]!, path[6]!));

// maybe fold needs Blb vs Bls / definition of Pne
const foldMids = [
  r`,j \Oc j_0, i \Oc i_0, Rc(j_0; i_0), \Blb{if(j_0 \Pe i_0)}{,j_0 \Os, i_0 \Os,}{,j_0 \Os, i_0 \Os,},`,
  r`, \Blb{if(j \Pne i)}{,}{,},`,
];
console.log('fold direct from spaced:', just(14, path[5]!, foldMids[1]!));
