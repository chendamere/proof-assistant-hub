import { just, checkPath, ensure } from './ch25-lab';

// Rewrite end using Ins instead of In
const endPath = [
  ',t \\nPu,t \\Oa j_2,t \\Oa j_1,',
  ',Ins(t;j_2),t \\Oa j_1,',
  ',Ins(t;j_2),t \\nPu,t \\Oa j_1,',
  ',Ins(t;j_2),Ins(t;j_1),',
].map(ensure);

console.log('end with Ins');
checkPath(12, endPath);

console.log('\ndef-Ins reverse add?', just(12, ',Ins(t;j_2),t \\Oa j_1,', ',Ins(t;j_2),t \\nPu,t \\Oa j_1,'));
console.log('fold second', just(12, ',Ins(t;j_2),t \\nPu,t \\Oa j_1,', ',Ins(t;j_2),Ins(t;j_1),'));

// Maybe skip adding nPu - go straight
console.log(
  'direct fold both',
  just(12, ',t \\nPu,t \\Oa j_2,t \\Oa j_1,', ',Ins(t;j_2),Ins(t;j_1),')
);
console.log(
  'fold one then other',
  just(12, ',Ins(t;j_2),t \\Oa j_1,', ',Ins(t;j_2),Ins(t;j_1),')
);

// insert-26 drops nPu when Ins present?
console.log('insert26', just(12, ',Ins(t;j_1),t \\nPu,t \\Oa j_2,', ',Ins(t;j_1),t \\Oa j_2,'));

// Start: if theorem used Ins,Ins
console.log('start expand', just(12, ',Ins(t;j_1),Ins(t;j_2),', ',Ins(t;j_1),t \\nPu,t \\Oa j_2,'));

// Mid paths for Pe duplex / nPu transfer / drop
console.log('\n-- mid Pe --');
const pePath = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Pe t_0,Ins(t;j_1),t \\Oa j_2,t_0 \\Os,', // identical-75
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Pe t_0,t \\Oa j_2,t_0 \\Os,', // reorder
].map(ensure);
checkPath(12, pePath);

console.log('\n-- drop Pe after transfer --');
const dropPe = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t \\Pe t_0,t_0 \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\Pe t_0,Ins(t;j_1),t_0 \\Oa j_2,t_0 \\Os,', // reorder Pe together?
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,Ins(t;j_1),t_0 \\Oa j_2,t_0 \\Os,', // drop via 75
].map(ensure);
checkPath(12, dropPe);

console.log('\n-- nPu transfer --');
const nPu = [
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_1,t_0 \\Oa j_2,t_0 \\Os,',
].map(ensure);
checkPath(12, nPu);

console.log('\n-- drop Ps Pe --');
const drop = [
  ',t \\Oc t_0,t \\Ps t_0,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,',
  ',t \\Oc t_0,t \\Ps t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,', // drop Pe 75
  ',t \\Oc t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,t_0 \\Os,', // copy-identical drop Ps
].map(ensure);
checkPath(12, drop);
