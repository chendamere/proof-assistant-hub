import { loadFlat1, ensure, fp, runPath, bindHop, bb, A, B, D, IPU, TAIL, E } from './probe-ch16-122f1-lib';
const s = loadFlat1();
const L = ensure(s[47]!);
const R = ensure(s[48]!);
const ob = 'i \\Ob t_1';
const Y = bb('t_1 \\Pc j', '\\Ot s_1', 'i \\Od s_1');
const W = bb(IPU, B, D);
const TRUE = `${A},${W}`; // true arm of outer Bb (unchanged)
const mk = (falseArm: string) => E(bb(IPU, TRUE, falseArm), TAIL);
const Yd = (c: string) => bb('t_1 \\Pc j', `\\Ot s_1,${c}`, `i \\Od s_1,${c}`);
const cB = 't_1 \\Os,' + B;
const cD = 't_1 \\Os,' + D;
const PC = 't_1 \\Pc j';
const a1 = `\\Ot s_1,${cB}`, b1 = `i \\Od s_1,${cB}`, c1 = `\\Ot s_1,${cD}`, d1 = `i \\Od s_1,${cD}`;

const seq: string[] = [];
seq.push(L);                                                                           // m0
seq.push(mk(`${ob},` + bb(IPU, `${Y},${cB}`, `${Y},${cD}`)));                           // m1 null-11 (pull i Ob t1)
seq.push(mk(`${ob},` + bb(IPU, Yd(cB), `${Y},${cD}`)));                                 // m2 equiv-code-dist (true arm)
seq.push(mk(`${ob},` + bb(IPU, Yd(cB), Yd(cD))));                                       // m3 equiv-code-dist (false arm)
seq.push(mk(`${ob},` + bb(PC, bb(IPU, a1, c1), bb(IPU, b1, d1))));                      // m4 connectivity-26 swap (needs tcBinding when nested)
seq.push(mk(`${ob},` + bb(PC, `\\Ot s_1,${bb(IPU, cB, cD)}`, bb(IPU, b1, d1))));        // m5 null-7  (pull Ot s1)
seq.push(mk(`${ob},` + bb(PC, `\\Ot s_1,${bb(IPU, cB, cD)}`, `i \\Od s_1,${bb(IPU, cB, cD)}`))); // m6 null-10 (pull i Od s1)
seq.push(mk(`${ob},` + bb(PC, `\\Ot s_1,t_1 \\Os,${W}`, `i \\Od s_1,${bb(IPU, cB, cD)}`)));      // m7 null-12 (pull t1 Os, true)
seq.push(mk(`${ob},` + bb(PC, `\\Ot s_1,t_1 \\Os,${W}`, `i \\Od s_1,t_1 \\Os,${W}`)));          // m8 null-12 (false)
seq.push(mk(`${ob},${Y},t_1 \\Os,${W}`));                                               // m9 equiv-code-dist reverse
console.log('last==R', fp(seq[seq.length - 1]!) === fp(R));

console.log('--- without tcBinding ---');
runPath('47->48 (no binding)', seq);
bindHop('rules-of-node-connectivity-26-bificj', seq[3]!, seq[4]!, { c_1: a1, c_3: b1, c_2: c1, c_4: d1 });
console.log('--- with tcBinding on m3->m4 ---');
runPath('47->48 (with binding)', seq);
