import { loadFlat1, ensure, fp, runPath, jLib, bindHop, bb, A, B, C, D, IPU, E } from './probe-ch16-122f1-lib';
const s = loadFlat1();
const L = ensure(s[51]!);
const R = ensure(s[52]!);
const S1 = 's_1 \\Pu';
const X1 = bb(IPU, A, C);
const ob2 = 'i \\Ob t_2';
const PC2 = 't_2 \\Pc j';
const Y2 = bb(PC2, '\\Ot s_2', 'i \\Od s_2');
const W2 = bb('s_2 \\Pu', 's_2 \\Os,s_1 \\Os,\\Tc c_3', 's_2 \\Os,s_1 \\Os,\\Tc c_2');
const X2 = bb(IPU, B, D);
const TRUEREST = 's_1 \\Os,\\Tc c_1';
const FALSEARM = `${X2},${W2}`;
const mk = (z: string) => E(X1, bb(S1, z ? `${z},${TRUEREST}` : TRUEREST, FALSEARM));
const sB = 's_2 \\Os';
const Dsf = (mid: string) => `${ob2},${mid}`;   // helper
const seq: string[] = [];
seq.push(L);
seq.push(mk(bb(IPU, ``.length ? sB.replace(sB, '') : '', '') ) ); // placeholder replaced below
seq.length = 1;
// z0
const z = (t: string, f: string) => bb(IPU, t, f);
const zs: string[] = [
  z(`${B},${sB}`, `${D},${sB}`),                                                    // z0 (=L)
  z(``, `${D},${sB}`),                                                              // z1 create-id (rev): i Od s2, s2 Os -> ,
  z(``, `${ob2},${Y2},${sB},t_2 \\Os`),                                              // z2 swap-release-release
  z(``, `${ob2},${bb(PC2, `\\Ot s_2,${sB}`, `i \\Od s_2,${sB}`)},t_2 \\Os`),         // z3 equiv-code-dist
  z(``, `${ob2},${bb(PC2, ``, `i \\Od s_2,${sB}`)},t_2 \\Os`),                       // z4 create-temp rev
  z(``, `${ob2},${bb(PC2, ``, ``)},t_2 \\Os`),                                       // z5 create-id rev
  z(``, `${ob2},t_2 \\Os`),                                                          // z6 empty Bb removal (?)
  z(``, ``),                                                                         // z7 create-subnode rev
];
const all: string[] = zs.map((x) => mk(x));
all.push(mk('')); // z8: Bb{i Pu}{,}{,} -> ,
console.log('all[0]==L', fp(all[0]!) === fp(L), ' last==R', fp(all[all.length - 1]!) === fp(R));
runPath('51->52', all);
