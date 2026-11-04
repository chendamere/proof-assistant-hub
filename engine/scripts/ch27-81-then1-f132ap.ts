import { just, hypFor, fingerprint as fp } from './ch27-lab';

const hyp = hypFor(81, 1);
const start =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
const tgt =
  ',\\In \\Ps i,i \\nPu,IsCpo(i;r),i \\On,r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(r_1;r),IsCpo(i;r_10),Rcpo(i;r_10),Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

function tryStep(name: string, a: string, b: string): string | null {
  const r = just(81, a, b, hyp);
  console.log(name, r ?? 'FAIL');
  if (!r) {
    console.log('  L', fp(a));
    console.log('  R', fp(b));
  }
  return r ? b : null;
}

let s = start;
console.log('start', fp(s));

// 1 drop Pu via rcpo-3
{
  const n = s.replace(
    'IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
    'IsCpo(i;r_10),Rcpo(i;r_10),'
  );
  const r = tryStep('1 drop Pu', s, n);
  if (r) s = r;
}

// 2 Rcpo past Pc
{
  const n = s.replace(
    'IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
    'IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),'
  );
  const r = tryStep('2 Rcpo past Pc', s, n);
  if (r) s = r;
}

// probes from here
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

console.log('\n--- probes from after 2 ---');
console.log(fp(s));

// Is past nPcr with exact left
t(
  'Is past nPcr exact',
  s,
  s.replace(
    'i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
    'i \\On,IsCpo(i;r_10),r_10 \\nPc r,r_1 \\Pc r_10,Rcpo(i;r_10),'
  )
);

// park iOn between Pc and Rcpo
t(
  'iOn past nPcr',
  s,
  s.replace(
    'i \\On,r_10 \\nPc r,IsCpo(i;r_10),',
    'r_10 \\nPc r,i \\On,IsCpo(i;r_10),'
  )
);

t(
  'iOn past Is',
  s.replace(
    'i \\On,r_10 \\nPc r,IsCpo(i;r_10),',
    'r_10 \\nPc r,i \\On,IsCpo(i;r_10),'
  ),
  s.replace(
    'i \\On,r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,',
    'r_10 \\nPc r,IsCpo(i;r_10),i \\On,r_1 \\Pc r_10,'
  )
);

// Is past Pc with nPcr left — expect null
t(
  'Is past Pc nPcr left',
  s,
  s.replace(
    'r_10 \\nPc r,IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),',
    'r_10 \\nPc r,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r_10),'
  )
);

// Is(r1) past Rcpo to get Is|Pc|Is(r1)|Rcpo? or Pc|Is(r1)|Is|Rcpo
t(
  'Is(r1) past Rcpo',
  s,
  s.replace(
    'Rcpo(i;r_10),IsCpo(r_1;r),',
    'IsCpo(r_1;r),Rcpo(i;r_10),'
  )
);

// drop Rcpo via i Pu — need add i Pu?
t(
  'add i Pu Is|iPu|Rcpo',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),'
);
t(
  'add i Pu via rcpo-3? Is|r10Pu was rcpo-3',
  ',IsCpo(i;r_10),Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),'
);
t(
  'thm-Rcpo-null Is|iPu|Rcpo',
  ',IsCpo(i;r_10),i \\Pu,Rcpo(i;r_10),',
  ',IsCpo(i;r_10),i \\Pu,'
);
t(
  'thm-R-i-null iPu|Rcpo',
  ',i \\Pu,Rcpo(i;r_10),',
  ',i \\Pu,'
);

// 63 pattern: Is past Rcpo first (with Pu present — we dropped it)
// re-add Pu, Is past Rcpo?
{
  const withPu = start; // still has Pu
  t(
    'Is past Rcpo with Pu between? Is|Pu|Rcpo → Pu|Is|Rcpo no',
    withPu,
    withPu.replace(
      'IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),',
      'r_10 \\Pu,IsCpo(i;r_10),Rcpo(i;r_10),'
    )
  );
  t(
    'Is past Rcpo after dropping Pu',
    s.replace('IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),', 'IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,'),
    s.replace('IsCpo(i;r_10),r_1 \\Pc r_10,Rcpo(i;r_10),', 'Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,')
  );
}

// From L with Pu: Is past Rcpo using rcpo-52 with Pu parked
t(
  'rcpo-52 Is past Rcpo bare',
  ',IsCpo(i;r_10),Rcpo(i;r_10),r_1 \\Pc r_10,',
  ',Rcpo(i;r_10),IsCpo(i;r_10),r_1 \\Pc r_10,'
);

console.log('\ncur', fp(s));
console.log('tgt', fp(tgt));
