import { ensure, checkPath, fingerprint } from './ch25-lab';

const full = [
  ',Ins(t;j_1),Ins(t;j_2),',
  ',Ins(t;j_1),t \\nPu,t \\Oa j_2,',
  ',Ins(t;j_1),t \\Oa j_2,',
  ',t \\Oc t_0,t_0 \\Os,Ins(t;j_1),t \\Oa j_2,',
  ',t \\Oc t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // Pe past t0 nPu to meet Oa j1
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // park j1
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\nPu,t \\Pe t_0,t_0 \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // swap to Pe, t Oa j2, t0 Oa j1
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  // === fold t0 bridge (from 12ab) ===
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_2,t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,Ins(t_0;j_2),t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,Ins(t_0;j_2),t \\Pe t_0,t_0 \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,Ins(t_0;j_2),t \\Pe t_0,t \\Oa j_1,t_0 \\Os,',
  // === finish (from 12ad/ae) ===
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,Ins(t_0;j_2),t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_2),t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_2),t \\nPu,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_2),Ins(t;j_1),t_0 \\Os,',
  // drop Pe Ps Oc Os
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_2),Ins(t;j_1),t_0 \\Os,',
  ',t \\Oc t_0,Ins(t;j_2),Ins(t;j_1),t_0 \\Os,',
  ',Ins(t;j_2),t \\Oc t_0,Ins(t;j_1),t_0 \\Os,',
  ',Ins(t;j_2),Ins(t;j_1),t \\Oc t_0,t_0 \\Os,',
  ',Ins(t;j_2),Ins(t;j_1),',
].map(ensure);

console.log('FULL');
const f = checkPath(12, full);
console.log(f < 0 ? 'PATH OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(full[f]!));
  console.log('R', fingerprint(full[f + 1]!));
}
