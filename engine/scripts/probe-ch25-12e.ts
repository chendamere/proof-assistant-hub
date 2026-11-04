import { just, fingerprint, ensure, checkPath } from './ch25-lab';

// Pe duplex: from one Pe to Pe ... Pe with Pe after Ins
const L = ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,';
const R = ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Pe t_0,t \\Oa j_2,t_0 \\Os,';

const mids = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_1),t \\Pe t_0,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t \\Pe t_0,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_1),t \\Pe t_0,t \\Pe t_0,t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,t \\Pe t_0,',
];
console.log('direct', just(12, L, R));
for (const m of mids) {
  const a = just(12, L, m);
  const b = just(12, m, R);
  if (a || b) console.log((a ?? 'FAIL') + ' / ' + (b ?? 'FAIL'), fingerprint(m));
}

// After identical-75 duplex at front, bubble second Pe right past Ins
console.log('\nbubble Pe past Ins');
checkPath(12, [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Pe t_0,t \\Oa j_2,t_0 \\Os,',
].map(ensure));

// Try IndependentItemReorder style - maybe Ins blocks Pe?
console.log('bare reorder', just(12, ',t \\Pe t_0,Ins(t;j_1),', ',Ins(t;j_1),t \\Pe t_0,'));
console.log('bare reorder2', just(12, ',Ins(t;j_1),t \\Pe t_0,', ',t \\Pe t_0,Ins(t;j_1),'));
console.log(
  'two Pe reorder',
  just(12, ',t \\Pe t_0,t \\Pe t_0,Ins(t;j_1),', ',t \\Pe t_0,Ins(t;j_1),t \\Pe t_0,')
);

// Drop Pe path after Oa transfer
console.log('\ndrop Pe variants');
const DL = ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Os,';
const DR = ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t_0 \\Oa j_2,t_0 \\Os,';
const dmids = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Pe t_0,Ins(t;j_1),t_0 \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,Ins(t;j_1),t \\Pe t_0,t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t_0 \\Oa j_2,t \\Pe t_0,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t_0 \\Oa j_2,t_0 \\Os,t \\Pe t_0,',
];
console.log('direct drop', just(12, DL, DR));
for (const m of dmids) {
  const a = just(12, DL, m);
  const b = just(12, m, DR);
  if (a || b) console.log((a ?? 'FAIL') + ' / ' + (b ?? 'FAIL'), fingerprint(m));
}

// identical-75 drop when two Pe adjacent
console.log(
  '75 drop adjacent',
  just(12, ',t \\Pe t_0,t \\Pe t_0,Ins(t;j_1),', ',t \\Pe t_0,Ins(t;j_1),')
);
console.log(
  '75 drop with gap?',
  just(12, ',t \\Pe t_0,Ins(t;j_1),t \\Pe t_0,', ',t \\Pe t_0,Ins(t;j_1),')
);
