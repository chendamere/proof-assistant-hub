/**
 * Emit verified opening-dance + catalog remaining fails for proofs 1,2,3.
 */
import { just, hypFor, fingerprint, ensure, stepsFor } from './ch27-lab.ts';

const THM = 55;

function openDance(passengers: string): string[] {
  // passengers sit after IsCpo(i;…) and before Rcpo
  // Start: i nPu, In Ps i, IsCpo(...), PASSENGERS, Rcpo
  // Returns full path including start and end matching common TeX first then step
}

for (const p of [1, 2, 3]) {
  const hyp = hypFor(THM, p);
  const steps = stepsFor(THM, 'then', p);
  console.log(`\n==== proof ${p} ====`);
  console.log('start', fingerprint(steps[0]!));
  console.log('step1', fingerprint(steps[1]!));
  // Try standard opening dance adapted to this start
  const s0 = steps[0]!;
  // Parse: expect i nPu, In Ps i, IsCpo(...), ...
  const path = [s0];
  const tryStep = (expr: string) => {
    const e = ensure(expr);
    const j = just(THM, path[path.length - 1]!, e, hyp);
    if (!j) return false;
    console.log(`  ${path.length - 1}->${path.length}: ${j}`);
    path.push(e);
    return true;
  };

  // Generic: mirror proof0 opening on whatever atoms follow
  // Extract atoms after IsCpo first occurrence
  const body = fingerprint(s0).replace(/^,/, '').replace(/,$/, '');
  console.log('body', body);

  // Manual per proof based on known starts
  if (p === 1) {
    const ok =
      tryStep(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),') &&
      tryStep(',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),') &&
      tryStep(',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),') &&
      tryStep(',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),') &&
      tryStep(',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), Rcpo(i;r_1),') &&
      tryStep(',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),') &&
      tryStep(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),');
    console.log('open1', ok, 'n', path.length);
  }
  if (p === 2) {
    const ok =
      tryStep(',i \\nPu, IsCpo(i;r), \\In \\Ps i, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),') &&
      tryStep(',IsCpo(i;r), i \\nPu, \\In \\Ps i, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),') &&
      tryStep(',IsCpo(i;r), \\In \\Ps i, i \\nPu, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),') &&
      tryStep(',\\In \\Ps i, IsCpo(i;r), i \\nPu, IsCpo(j;r), Rcpo(i;r), Rcpo(j;r),') &&
      tryStep(',\\In \\Ps i, IsCpo(i;r), IsCpo(j;r), i \\nPu, Rcpo(i;r), Rcpo(j;r),');
    console.log('open2', ok, 'n', path.length);
  }
  if (p === 3) {
    const ok =
      tryStep(
        ',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
      ) &&
      tryStep(
        ',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
      ) &&
      tryStep(
        ',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
      ) &&
      tryStep(
        ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, IsCpo(j;r_2), i \\nPc r_2, j \\nPc r_1, r_1 \\nPc r_2, Rcpo(i;r_1), Rcpo(j;r_2),'
      );
    console.log('open3', ok, 'n', path.length);
  }
}
