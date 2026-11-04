import { just, ensure, checkPath, fingerprint } from './ch25-lab';

// Full rewrite path for thm12 with Ins/Ins (fix In)
const path = [
  // start from extracted step0 (after In/Ins expand already done in old proof)
  ',Ins(t;j_1),t \\nPu,t \\Oa j_2,',
  ',Ins(t;j_1),t \\Oa j_2,', // insert-26
  ',t \\Oc t_0,t_0 \\Os,Ins(t;j_1),t \\Oa j_2,', // create-copy
  ',t \\Oc t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,', // derived
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,', // copy-identical
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,', // identical-75
  // EXPAND Ins so Pe can move
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // duplex Pe
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // bubble one Pe next to Oa j2
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Pe t_0,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Pe t_0,t \\Oa j_2,t_0 \\Os,',
  // transfer Oa j2 via Pe
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Os,',
  // drop duplex Pe
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  // duplex nPu for transfer
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\nPu,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  // move one nPu next to Pe
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  // transfer nPu via Pe
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  // reorder Oa j1 past t0 Oa j2? need t Oa j2 from t0 via reverse transfer for swap goals
  // Goal shape before fold: t nPu, t Oa j2, t Oa j1 (with Oc Os cleanup)
  // So need: transfer t0 Oa j2 BACK to t Oa j2, and transfer t0 nPu back? 
  // Looking at original: after nPu transfer to t0, they swap Oa order then reverse nPu transfer
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  // reverse Oa: t0 Oa j2 -> t Oa j2 via Pe
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  // reverse nPu: t0 nPu -> t nPu
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  // undup nPu
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  // drop Pe then Ps
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t_0 \\Os,t \\nPu,t \\Oa j_2,t \\Oa j_1,',
  ',t \\nPu,t \\Oa j_2,t \\Oa j_1,',
  // fold
  ',Ins(t;j_2),t \\Oa j_1,',
  ',Ins(t;j_2),t \\nPu,t \\Oa j_1,',
  ',Ins(t;j_2),Ins(t;j_1),',
].map(ensure);

console.log('FULL');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}
