import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const endgame = [
  ',t \\Pe t_0,t \\Oa j_1,Ins(t;j_2),',
  ',t \\Pe t_0,t_0 \\Oa j_1,Ins(t;j_2),',
  ',t \\Pe t_0,t_0 \\Oa j_1,t \\nPu,Ins(t;j_2),',
  ',t \\Pe t_0,t \\nPu,t_0 \\Oa j_1,Ins(t;j_2),',
  ',t \\Pe t_0,t \\nPu,t \\Oa j_1,Ins(t;j_2),',
  ',t \\Pe t_0,Ins(t;j_1),Ins(t;j_2),',
].map(ensure);
console.log('endgame');
const f = checkPath(12, endgame);
console.log(f < 0 ? 'OK' : 'broke ' + f);

// Now stitch from start of theorem with Ins/Ins through to known good t Pe, t Oa j1, Ins(t;j2)
const full = [
  ',Ins(t;j_1),Ins(t;j_2),',
  ',Ins(t;j_1),t \\nPu,t \\Oa j_2,',
  ',Ins(t;j_1),t \\Oa j_2,', // insert-26 drop nPu
  ',t \\Oc t_0,t_0 \\Os,Ins(t;j_1),t \\Oa j_2,',
  ',t \\Oc t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  // expand Ins
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // Pe past nPu, park Oa j1, swap, get t Oa j2, fold Ins j2, unpark to t Oa j1 before Ins — known path from 12n
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_2),t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  // endgame with scaffolding
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Oa j_1,t \\nPu,Ins(t;j_2),t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t_0 \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),Ins(t;j_2),t_0 \\Os,',
  // wait — that's Ins j1, Ins j2 — we need Ins j2, Ins j1!
].map(ensure);
console.log('\nfull (wrong order check)');
const f2 = checkPath(12, full);
console.log(f2 < 0 ? 'OK' : 'broke ' + f2);
if (f2 >= 0) {
  console.log('L', fingerprint(full[f2]!));
  console.log('R', fingerprint(full[f2 + 1]!));
}
