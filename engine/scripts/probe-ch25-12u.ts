import { just, ensure, checkPath, fingerprint } from './ch25-lab';

// Mid-copy between Oa and Ins
const path = [
  ',t \\Oa j_1,Ins(t;j_2),',
  ',t \\Oa j_1,t \\Oc t_0,t_0 \\Os,Ins(t;j_2),',
  ',t \\Oa j_1,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,Ins(t;j_2),',
  ',t \\Oa j_1,t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,Ins(t;j_2),',
  // need Pe before Oa j1
  ',t \\Oa j_1,t \\Oc t_0,t \\Pe t_0,t \\Ps t_0,t_0 \\Os,Ins(t;j_2),',
  ',t \\Oa j_1,t \\Pe t_0,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,Ins(t;j_2),',
  ',t \\Pe t_0,t \\Oa j_1,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,Ins(t;j_2),', // Pe past Oa? 
].map(ensure);
console.log('mid-copy');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}

// From t Pe, t Oa j1, Ins — we already can get here. Drop scaffolding carefully 
// then create copy BETWEEN by: create at start, bubble Ins left past copy?
console.log('\nfrom known good state drop+recreate mid');
const p2 = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  // drop Pe Ps
  ',t \\Oc t_0,t \\Ps t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  ',t \\Oc t_0,t \\Oa j_1,Ins(t;j_2),t_0 \\Os,',
  // bubble Oc Os out
  ',t \\Oa j_1,t \\Oc t_0,Ins(t;j_2),t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),t \\Oc t_0,t_0 \\Os,',
  ',t \\Oa j_1,Ins(t;j_2),',
  // create mid: create-copy then move Ins right past copy? create adds at front or end
  ',t \\Oc t_1,t_1 \\Os,t \\Oa j_1,Ins(t;j_2),',
  // bubble copy between Oa and Ins
  ',t \\Oa j_1,t \\Oc t_1,t_1 \\Os,Ins(t;j_2),',
  ',t \\Oa j_1,t \\Oc t_1,t \\Ps t_1,t_1 \\Os,Ins(t;j_2),',
  ',t \\Oa j_1,t \\Oc t_1,t \\Ps t_1,t \\Pe t_1,t_1 \\Os,Ins(t;j_2),',
].map(ensure);
const f2 = checkPath(12, p2);
console.log(f2 < 0 ? 'OK' : 'broke ' + f2);
if (f2 >= 0) {
  console.log('L', fingerprint(p2[f2]!));
  console.log('R', fingerprint(p2[f2 + 1]!));
}
