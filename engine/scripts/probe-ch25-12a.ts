import { just, fingerprint, dumpFails, ensure } from './ch25-lab';

dumpFails(12);

console.log('\n-- probes --');
const probes: [string, string, string][] = [
  // step5 duplex Pe
  [
    'dup Pe',
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Pe t_0,t \\Oa j_2,t_0 \\Os,',
  ],
  [
    'add Pe via id',
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ],
  // transfer Oa via Pe: t Pe t0, t Oa j2 => t Pe t0, t0 Oa j2
  [
    'Oa via Pe',
    ',t \\Pe t_0,t \\Oa j_2,',
    ',t \\Pe t_0,t_0 \\Oa j_2,',
  ],
  [
    'Oa via Pe full',
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Pe t_0,t \\Oa j_2,t_0 \\Os,',
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Os,',
  ],
  // drop Pe
  [
    'drop Pe',
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Os,',
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t_0 \\Oa j_2,t_0 \\Os,',
  ],
  // nPu transfer via Pe
  [
    'nPu via Pe bare',
    ',t \\Pe t_0,t \\nPu,',
    ',t \\Pe t_0,t_0 \\nPu,',
  ],
  [
    'nPu via Pe duplex',
    ',t \\Pe t_0,t \\nPu,t \\nPu,',
    ',t \\Pe t_0,t \\nPu,t_0 \\nPu,',
  ],
  // drop Ps Pe
  [
    'drop Ps Pe',
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
    ',t \\Oc t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ],
  [
    'drop Pe only',
    ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
    ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ],
  [
    'drop Ps only',
    ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
    ',t \\Oc t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ],
  // fold In
  [
    'fold In',
    ',t \\nPu,t \\Oa j_2,',
    ',In(t;j_2),',
  ],
  [
    'fold In ctx',
    ',t \\nPu,t \\Oa j_2,t \\Oa j_1,',
    ',In(t;j_2),t \\Oa j_1,',
  ],
  [
    'add nPu to In',
    ',In(t;j_2),t \\Oa j_1,',
    ',In(t;j_2),t \\nPu,t \\Oa j_1,',
  ],
  [
    'fold Ins',
    ',In(t;j_2),t \\nPu,t \\Oa j_1,',
    ',Ins(t;j_2),In(t;j_1),',
  ],
  [
    'fold Ins via In',
    ',t \\nPu,t \\Oa j_1,',
    ',In(t;j_1),',
  ],
  [
    'In to Ins',
    ',In(t;j_2),',
    ',Ins(t;j_2),',
  ],
];

for (const [lab, a, b] of probes) {
  console.log(lab, just(12, a, b) ?? 'FAIL');
}
