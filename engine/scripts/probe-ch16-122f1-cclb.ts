import { loadFlat1, ensure, prior, index, bb, A, B, C, D, IPU, TAIL, E } from './probe-ch16-122f1-lib';
import { checkInferenceRules } from '../src/inferenceRules';
const s = loadFlat1();
const r = prior.find((x) => x.id === 'rules-of-empty-branch-function-1-cclb')!;
console.log(r.id, r.leftSide, '<->', r.rightSide);
const chk = (a: string, b: string) => {
  const x = checkInferenceRules(ensure(a), ensure(b), r.leftSide, r.rightSide, { dagCache: index.dagCache });
  return x.match;
};
console.log('49->50 direct cclb', chk(s[49]!, s[50]!));
// simple: X, Bb{s1 Pu}{P}{Q}  ->  Bb{s1 Pu}{X,P}{X,Q}
const X = bb(IPU, B, D);
const W = bb('s_1 \\Pu', 's_2 \\Os', 's_2 \\Os,s_1 \\Os');
console.log('simple top', chk(E(X, W), E(bb('s_1 \\Pu', `${X},s_2 \\Os`, `${X},s_2 \\Os,s_1 \\Os`))));
console.log('atom top', chk(E(B, W), E(bb('s_1 \\Pu', `${B},s_2 \\Os`, `${B},s_2 \\Os,s_1 \\Os`))));
console.log('simple nested', chk(E(bb(IPU, A, `${X},${W}`)), E(bb(IPU, A, bb('s_1 \\Pu', `${X},s_2 \\Os`, `${X},s_2 \\Os,s_1 \\Os`)))));
