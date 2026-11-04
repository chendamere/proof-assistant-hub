import { stepsFor, checkPath, hypFor } from "./ch20-lab";

for (const thm of [162, 163, 164, 165]) {
  try {
    const s = stepsFor(thm, "flat");
    const h = checkPath(thm, s, null, false);
    console.log(thm, "flat", s.length, "failAt", h);
    if (h >= 0) {
      checkPath(thm, s, null, true);
    }
  } catch (e: any) {
    console.log(thm, "flat ERR", e.message);
  }
  for (const part of ["base", "then"] as const) {
    try {
      const s = stepsFor(thm, part);
      const hyp = hypFor(thm);
      const h = checkPath(thm, s, hyp, false);
      console.log(thm, part, s.length, "failAt", h, "hyp", !!hyp);
      if (h >= 0) checkPath(thm, s, hyp, true);
    } catch {
      /* no ind */
    }
  }
}
