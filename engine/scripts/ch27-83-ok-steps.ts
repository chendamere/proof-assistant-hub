import { fingerprint as fp, stepsFor, just } from './ch27-lab';

const flat = stepsFor(83, 'flat').map(fp);
const ok: number[] = [];
const bad: number[] = [];
for (let i = 0; i < flat.length - 1; i++) {
  const j = just(83, flat[i]!, flat[i + 1]!);
  if (j) ok.push(i);
  else bad.push(i);
}
console.log('ok', ok.length, ok);
console.log('bad', bad.length, bad);

// Show first ok after the early fails
for (const i of ok.slice(0, 15)) {
  console.log(`ok ${i}->${i + 1}`, just(83, flat[i]!, flat[i + 1]!));
}
