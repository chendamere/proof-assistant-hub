import { loadFlat1, ensure, fp, runPath, jLib, bb, A, B, C, D, IPU, E } from './probe-ch16-122f1-lib';
const s = loadFlat1();
const L = ensure(s[52]!);
const R = ensure(s[53]!);
const S1 = 's_1 \\Pu';
const X1 = bb(IPU, A, C);
const X2 = bb(IPU, B, D);
const W2 = bb('s_2 \\Pu', 's_2 \\Os,s_1 \\Os,\\Tc c_3', 's_2 \\Os,s_1 \\Os,\\Tc c_2');
const mk = (f: string) => E(X1, bb(S1, 's_1 \\Os,\\Tc c_1', f));
const seq = [
  mk(`${X2},${W2}`),
  mk(bb('i \\Pb j', 's_1 \\Os,\\Tc c_3', 's_1 \\Os,\\Tc c_2')),      // subnode-0 (reverse) with kept arm tails
  mk(`s_1 \\Os,${bb('i \\Pb j', '\\Tc c_3', '\\Tc c_2')}`),         // pull s1 Os out of Bb{i Pb j}
];
console.log('m0==L', fp(seq[0]!) === fp(L), 'last==R', fp(seq[2]!) === fp(R));
runPath('52->53', seq);
