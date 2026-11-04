import { ensure, just, stepsFor } from "./ch20-lab";

const s = stepsFor(165, "flat");
let hop = 23;
while (hop < s.length - 1) {
  const A = ensure(s[hop]!);
  const B = ensure(s[hop + 1]!);
  const j = just(165, A, B);
  if (j) {
    hop++;
    continue;
  }
  console.log("FAIL hop", hop);
  console.log("A", A);
  console.log("B", B);

  // Heuristic mids based on A/B string replace of first differing simple patterns
  const candidates: string[] = [];
  // If B has extra Ps after Oc
  if (B.includes("i \\Ps i_0") && !A.includes("i \\Ps i_0")) {
    candidates.push(A.replace("i \\Oc i_0,", "i \\Oc i_0,i \\Ps i_0,"));
  }
  if (B.includes("j \\Ps j_0") && !A.includes("j \\Ps j_0")) {
    candidates.push(A.replace("j \\Oc j_0,", "j \\Oc j_0,j \\Ps j_0,"));
  }
  // nPu transfer
  if (A.includes("i \\nPu") && B.includes("i_1 \\nPu") && !A.includes("i_1 \\nPu")) {
    candidates.push(A.replace(/i \\nPu/, "i_1 \\nPu"));
  }
  if (A.includes(",i \\Ps i_1, i \\Ps i_0,") || A.includes("i \\Ps i_1,i \\Ps i_0")) {
    /* regroup */
  }
  // regroup Ps: i Ps i_1, i Ps i_0 -> i Ps i_1, i_1 Ps i_0
  if (A.includes("i \\Ps i_1") && A.includes("i \\Ps i_0") && B.includes("i_1 \\Ps i_0")) {
    candidates.push(A.replace("i \\Ps i_0", "i_1 \\Ps i_0"));
  }
  if (A.includes("j \\Ps j_1") && A.includes("j \\Ps j_0") && B.includes("j_1 \\Ps j_0")) {
    candidates.push(A.replace("j \\Ps j_0", "j_1 \\Ps j_0"));
  }
  // pull Ps left of Oc block
  const mPull = ensure(
    A.replace(
      /i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,\\\\?\s*i \\Ps i_1, i \\Ps i_0, j \\Ps j_1, j \\Ps j_0,/,
      "i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,i \\Ps i_0,j \\Ps j_1,j \\Ps j_0,"
    )
  );

  for (let i = 0; i < candidates.length; i++) {
    const m = ensure(candidates[i]!);
    console.log(`cand${i} A->m`, just(165, A, m), "m->B", just(165, m, B));
  }

  // Manual from TeX pattern around regroup
  const manual = [
    ensure(
      ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,i \\Ps i_0,j \\Ps j_1,j \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
    ),
    ensure(
      ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,i_1 \\Ps i_0,j \\Ps j_1,j \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
    ),
    ensure(
      ",i \\Oc i_1,i_1 \\nPu,j \\Oc j_1,j_1 \\nPu,i \\On,i_1 \\On,j \\On,j_1 \\On,i \\Oc i_0,j \\Oc j_0,i \\Ps i_1,i_1 \\Ps i_0,j \\Ps j_1,j_1 \\Ps j_0,Rc(i_1; j_1),Rc(i_0; j_0),i_0 \\nPu,i_0 \\Os,j_0 \\Os,i_1 \\Os,j_1 \\Os,"
    ),
  ];
  for (let i = 0; i < manual.length; i++) {
    console.log(`man${i} A->m`, just(165, A, manual[i]!), "m->B", just(165, manual[i]!, B));
  }
  break;
}
