import { just, ensure, checkPath, fingerprint } from './ch25-lab';

// Dual copy: park j1 on t0, j2 on t1, restore j2 then j1 onto t
const path = [
  ',t \\nPu,t \\Oa j_1,t \\Oa j_2,',
  // create t0
  ',t \\nPu,t \\Oa j_1,t \\Oa j_2,t \\Oc t_0,t_0 \\Os,',
  ',t \\nPu,t \\Oa j_1,t \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
  ',t \\nPu,t \\Oa j_1,t \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t_0 \\Os,',
  // bubble Pe to Oa j2 and park j2 on t0 — wait we want j1 on t0 and j2 on t1.
  // Park j1 first on t0: bubble Pe to Oa j1
  ',t \\nPu,t \\Oa j_1,t \\Pe t_0,t \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t_0 \\Os,',
].map(ensure);
console.log('dual start');
const f = checkPath(12, path);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(path[f]!));
  console.log('R', fingerprint(path[f + 1]!));
}
console.log(
  'Pe past Oa from right create',
  just(
    12,
    ',t \\Oa j_2,t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,',
    ',t \\Oa j_2,t \\Pe t_0,t \\Oc t_0,t \\Ps t_0,'
  ) ?? 'FAIL'
);

// Create copies FIRST on the left (like original), expand, park with Pe on left
const left = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,',
  // create second copy t1 at end
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,t \\Oc t_1,t_1 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,t \\Oc t_1,t \\Ps t_1,t_1 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t_0 \\Os,t \\Oc t_1,t \\Ps t_1,t \\Pe t_1,t_1 \\Os,',
  // Park j2 on t1: need Pe_1 before Oa j2. Bubble Pe1 left past Os0 etc to Oa j2
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_1,t \\Oa j_2,t \\Pe t_1,t_0 \\Os,t \\Oc t_1,t \\Ps t_1,t_1 \\Os,',
].map(ensure);
console.log('\nleft dual');
const f2 = checkPath(12, left);
console.log(f2 < 0 ? 'OK' : 'broke ' + f2);
if (f2 >= 0) {
  console.log('L', fingerprint(left[f2]!));
  console.log('R', fingerprint(left[f2 + 1]!));
}
