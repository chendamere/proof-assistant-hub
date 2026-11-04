import { matchesCaseFocusOrMerge } from '../src/inferenceRules/caseFocus';

// Minimal with In Ps
const bb = ',\\Bb{j_1 \\Pu}{,a,}{,\\In \\Ps i_1, x,},';
const arm = ',\\In \\Ps i_1, x,';
console.log('minimal InPs focus', matchesCaseFocusOrMerge(bb, arm));

const bb2 = ',\\Bb{j_1 \\Pu}{,a,}{,\\Ps \\In i_1, x,},';
const arm2 = ',\\Ps \\In i_1, x,';
console.log('minimal PsIn focus', matchesCaseFocusOrMerge(bb2, arm2));
console.log('cross phase', matchesCaseFocusOrMerge(bb, arm2));
console.log('cross phase2', matchesCaseFocusOrMerge(bb2, arm));
