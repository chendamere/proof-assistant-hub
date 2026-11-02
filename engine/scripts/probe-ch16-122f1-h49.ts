import { loadFlat1, ensure, fp, runPath, bindHop, bb, A, B, C, D, IPU, E } from './probe-ch16-122f1-lib';
const s = loadFlat1();
const L = ensure(s[49]!);
const R = ensure(s[50]!);
const S1 = 's_1 \\Pu';
const P1 = 's_2 \\Os,s_1 \\Os,\\Tc c_1';
const W2 = bb('s_2 \\Pu', 's_2 \\Os,s_1 \\Os,\\Tc c_3', 's_2 \\Os,s_1 \\Os,\\Tc c_2');
const W = bb(S1, P1, W2);
const X1 = bb(IPU, A, C);
const X2 = bb(IPU, B, D);
const ob2 = 'i \\Ob t_2';
const PC2 = 't_2 \\Pc j';
const Y2 = bb(PC2, '\\Ot s_2', 'i \\Od s_2');
const Yd = (c1: string, c2: string) => bb(PC2, `\\Ot s_2,${c1}`, `i \\Od s_2,${c2}`);
const Wp = bb(S1, `t_2 \\Os,${P1}`, `t_2 \\Os,${W2}`);       // W' : t2 Os pushed in
const a = `\\Ot s_2,t_2 \\Os,${P1}`, b = `\\Ot s_2,t_2 \\Os,${W2}`, c = `i \\Od s_2,t_2 \\Os,${P1}`, d = `i \\Od s_2,t_2 \\Os,${W2}`;
const top = (...x: string[]) => E(X1, ...x);

const seq: string[] = [];
seq.push(L);
// m1: eq-code-dist fwd (Brs=X2, c=W)
seq.push(top(bb(IPU, `${B},${W}`, `${D},${W}`)));
// m2: null-10 rev: push i Od s2 into W (true arm)
seq.push(top(bb(IPU, bb(S1, `${B},${P1}`, `${B},${W2}`), `${D},${W}`)));
// m3: null-12 rev: push t2 Os into W (false arm)
seq.push(top(bb(IPU, bb(S1, `${B},${P1}`, `${B},${W2}`), `${ob2},${Y2},${Wp}`)));
// m4: eq-code-dist fwd: Y2 absorbs trailing W'
seq.push(top(bb(IPU, bb(S1, `${B},${P1}`, `${B},${W2}`), `${ob2},${bb(PC2, `\\Ot s_2,${Wp}`, `i \\Od s_2,${Wp}`)}`)));
// m5: null-7 rev: push Ot s2 into W' (Y2 true arm)
seq.push(top(bb(IPU, bb(S1, `${B},${P1}`, `${B},${W2}`), `${ob2},${bb(PC2, bb(S1, a, b), `i \\Od s_2,${Wp}`)}`)));
// m6: null-10 rev: push i Od s2 into W' (Y2 false arm)
const Ysw = bb(PC2, bb(S1, a, b), bb(S1, c, d));
seq.push(top(bb(IPU, bb(S1, `${B},${P1}`, `${B},${W2}`), `${ob2},${Ysw}`)));
// m7: connectivity-26 swap Y2-test <-> s1 Pu  (NESTED in false arm: needs tcBinding)
const Ysw2 = bb(S1, bb(PC2, a, c), bb(PC2, b, d));
seq.push(top(bb(IPU, bb(S1, `${B},${P1}`, `${B},${W2}`), `${ob2},${Ysw2}`)));
// m8: null-11 rev: push i Ob t2 into new Bb{s1 Pu}
seq.push(top(bb(IPU, bb(S1, `${B},${P1}`, `${B},${W2}`), bb(S1, `${ob2},${bb(PC2, a, c)}`, `${ob2},${bb(PC2, b, d)}`))));
// m9/m10: eq-code-dist rev: Y2{..c}{..c} -> Y2, c
seq.push(top(bb(IPU, bb(S1, `${B},${P1}`, `${B},${W2}`), bb(S1, `${ob2},${Y2},t_2 \\Os,${P1}`, `${ob2},${bb(PC2, b, d)}`))));
seq.push(top(bb(IPU, bb(S1, `${B},${P1}`, `${B},${W2}`), bb(S1, `${D},${P1}`, `${D},${W2}`))));
// m11: null-15 top-level swap i Pu <-> s1 Pu
seq.push(top(bb(S1, bb(IPU, `${B},${P1}`, `${D},${P1}`), bb(IPU, `${B},${W2}`, `${D},${W2}`))));
// m12/m13: eq-code-dist rev nested
seq.push(top(bb(S1, `${X2},${P1}`, bb(IPU, `${B},${W2}`, `${D},${W2}`))));
seq.push(top(bb(S1, `${X2},${P1}`, `${X2},${W2}`)));
console.log('last==R', fp(seq[seq.length - 1]!) === fp(R));

// manual Tc binding for the nested swap (m6 -> m7)
if (!process.env.NOBIND) bindHop('rules-of-node-connectivity-26-bificj', seq[6]!, seq[7]!, { c_1: a, c_2: b, c_3: c, c_4: d });
runPath('49->50' + (process.env.NOBIND ? ' [no binding]' : ''), seq);

