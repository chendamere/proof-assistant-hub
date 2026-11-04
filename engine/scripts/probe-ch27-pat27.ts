/**
 * Apply thm-27 gradual patterns to 65/69 fails and verify hops.
 */
import { just, hypFor, stepsFor, fingerprint as fp, dumpFails } from './ch27-lab';

function check(thm: number, path: string[], hyp: { leftSide: string; rightSide: string } | null) {
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(thm, path[i]!, path[i + 1]!, hyp);
    console.log(`  ${i}->${i + 1}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('   L', fp(path[i]!));
      console.log('   R', fp(path[i + 1]!));
      return false;
    }
  }
  return true;
}

// --- 65 base 0->1: i Pu past IsCpo/Fam ---
{
  console.log('\n## 65 base');
  const hyp = null;
  const path = [
    ',i \\Pu, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',IsCpo(i;r), i \\Pu, &Fam(r), Rcpo(i;r),',
    ',IsCpo(i;r), &Fam(r), i \\Pu, Rcpo(i;r),',
  ];
  check(65, path, hyp);
}

// --- 65 then 0->1: pattern 1 gradual ---
{
  console.log('\n## 65 then 0->1');
  const hyp = hypFor(65);
  const path = [
    ',i \\nPu, \\In \\Ps i, IsCpo(i;r), &Fam(r), Rcpo(i;r),',
    ',i \\nPu, IsCpo(i;r), \\In \\Ps i, &Fam(r), Rcpo(i;r),', // IsCpo past In (rcpo-13)
    ',IsCpo(i;r), i \\nPu, \\In \\Ps i, &Fam(r), Rcpo(i;r),', // IsCpo past nPu
    ',IsCpo(i;r), \\In \\Ps i, i \\nPu, &Fam(r), Rcpo(i;r),', // In past nPu
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Rcpo(i;r),', // In past IsCpo
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),', // Fam past nPu
  ];
  check(65, path, hyp);
}

// --- 65 then: expand, then pattern 3 before nsiin, hyp for Fam ---
{
  console.log('\n## 65 then full redesign');
  const hyp = hypFor(65);
  const path = [
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Rcpo(i;r),',
    // expand
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
    // keep Fam before nPu; move i On left — but first move IsCpo past In? Pattern 3:
    // Move IsCpo past In Ps then i On BEFORE converting to In Pn.
    // Current has In, IsCpo already. Move i On next to after needing IsCpo past In first - already In, IsCpo order.
    // Bubble: get to i nPu, Cpo, r On, In Ps, i On, IsCpo, Fam, Rcpo  OR with Fam before Rcpo
    // From thm27: get In Ps, i On adjacent with IsCpo after i On
    ',\\In \\Ps i, IsCpo(i;r), i \\nPu, &Fam(r), Cpo(r), r \\On, i \\On, Rcpo(i;r),', // Fam past nPu? wait we want Fam before nPu for contract...
  ];
  // Actually for Fam we need hyp. Path from earlier successful prefix:
  const path2 = [
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, i \\On, Rcpo(i;r),',
    // move i On left past r On, Cpo, nPu, Fam, IsCpo to after In
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), i \\On, r \\On, Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\nPu, i \\On, Cpo(r), r \\On, Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), &Fam(r), i \\On, i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
    ',\\In \\Ps i, IsCpo(i;r), i \\On, &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
    ',\\In \\Ps i, i \\On, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),',
    // Pattern 3 says: IsCpo past In THEN i On before nsiin.
    // So order should be: In Ps, IsCpo, i On → then somehow? 
    // Looking at thm27 line 94-96:
    // i nPu, Cpo, r On, In Ps, IsCpo, i On, Rcpo
    // i nPu, Cpo, r On, In Ps, i On, IsCpo, Rcpo  (rcpo-12: IsCpo past i On? reverse)
    // i nPu, Cpo, r On, i On, In Pn, IsCpo, Rcpo  (nsiin)
    // So: In Ps, IsCpo, i On → In Ps, i On, IsCpo → i On, In Pn, IsCpo
    ',\\In \\Ps i, IsCpo(i;r), i \\On, &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),', // back IsCpo before On
    ',\\In \\Ps i, i \\On, IsCpo(i;r), &Fam(r), i \\nPu, Cpo(r), r \\On, Rcpo(i;r),', // IsCpo past On? that's reverse of pattern
  ];
  console.log('prefix On moves:');
  check(65, path2, hyp);
}

// --- 69 then 0->1: insert Cpo,r On ---
{
  console.log('\n## 69 then 0->1');
  const hyp = hypFor(69);
  // L: i nPu, In Ps, IsCpo, i Os, Tm
  // R: i nPu, In Ps, IsCpo, i Os, Cpo, r On, Tm
  // From earlier: mid via rcpo-67/68?
  const path = [
    ',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\Os, &Tm(r),',
    ',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\Os, Cpo(r), &Tm(r),',
    ',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\Os, Cpo(r), r \\On, &Tm(r),',
  ];
  check(69, path, hyp);
}

// --- 69 then 5->6 In Ps->Pn with pattern 2+3 ---
{
  console.log('\n## 69 then InPs->Pn');
  const hyp = hypFor(69);
  // L: i nPu, IsCpo, In Ps, Cpo, r On, i On, i Os, Tm
  // R: i nPu, Cpo, r On, i On, In Pn, IsCpo, i Os, Tm
  // Pattern 3: IsCpo past In Ps then i On BEFORE nsiin
  // Start: i nPu, IsCpo, In Ps, Cpo, r On, i On, i Os, Tm
  const path = [
    ',i \\nPu, IsCpo(i;r), \\In \\Ps i, Cpo(r), r \\On, i \\On, i \\Os, &Tm(r),',
    // IsCpo past In? currently IsCpo before In. Move In left past IsCpo? or IsCpo right past In:
    ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Cpo(r), r \\On, i \\On, i \\Os, &Tm(r),', // In past IsCpo (rcpo-13)
    // Bubble In past Cpo, r On to meet i On? Pattern 2: bubble In past r On first (next-order-6)
    ',i \\nPu, \\In \\Ps i, IsCpo(i;r), Cpo(r), i \\On, r \\On, i \\Os, &Tm(r),',
    ',i \\nPu, \\In \\Ps i, IsCpo(i;r), i \\On, Cpo(r), r \\On, i \\Os, &Tm(r),',
    // Pattern 3: IsCpo past i On
    ',i \\nPu, \\In \\Ps i, i \\On, IsCpo(i;r), Cpo(r), r \\On, i \\Os, &Tm(r),',
    // nsiin
    ',i \\nPu, i \\On, \\In \\Pn i, IsCpo(i;r), Cpo(r), r \\On, i \\Os, &Tm(r),',
    // reorder to goal
    ',i \\nPu, i \\On, Cpo(r), r \\On, \\In \\Pn i, IsCpo(i;r), i \\Os, &Tm(r),',
    ',i \\nPu, Cpo(r), i \\On, r \\On, \\In \\Pn i, IsCpo(i;r), i \\Os, &Tm(r),',
    ',i \\nPu, Cpo(r), r \\On, i \\On, \\In \\Pn i, IsCpo(i;r), i \\Os, &Tm(r),',
  ];
  check(69, path, hyp);
}
