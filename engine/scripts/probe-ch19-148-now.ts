import { stepsFor, just, hypFor, ensure } from './ch19-lab';

for (const thm of [141, 145, 148, 149, 151]) {
  for (const part of thm === 148 ? (['base', 'then'] as const) : (['then'] as const)) {
    // 141/145 may be non-induction — try both via proof-steps if needed
  }
}

function checkThen(thm: number) {
  const hyp = hypFor(thm);
  const s = stepsFor(thm, 'then');
  if (!s.length) {
    console.log(thm, 'then: no steps');
    return;
  }
  const fails: number[] = [];
  for (let i = 0; i < s.length - 1; i++) {
    if (!just(thm, s[i]!, s[i + 1]!, hyp)) fails.push(i);
  }
  if (fails.length === 0) console.log(`PASS ${thm} then n=${s.length}`);
  else console.log(`FAIL ${thm} then n=${s.length}: ${fails.join(',')}`);
}

function checkBase(thm: number) {
  const s = stepsFor(thm, 'base');
  if (!s.length) {
    console.log(thm, 'base: no steps');
    return;
  }
  const fails: number[] = [];
  for (let i = 0; i < s.length - 1; i++) {
    if (!just(thm, s[i]!, s[i + 1]!, null)) fails.push(i);
  }
  if (fails.length === 0) console.log(`PASS ${thm} base n=${s.length}`);
  else console.log(`FAIL ${thm} base n=${s.length}: ${fails.join(',')}`);
}

checkBase(148);
checkThen(148);

// protect 141/145 via proof-steps table
import fs from 'fs';
const table = JSON.parse(fs.readFileSync('public/data/proof-steps-table.json', 'utf8')) as Record<
  string,
  string[]
>;
for (const thm of [141, 145]) {
  const key = Object.keys(table).find((k) => k.includes(`Rules_of_Number_Equal_Relationship::${thm}::`));
  if (!key) {
    console.log('protect', thm, 'key missing');
    continue;
  }
  const steps = table[key]!;
  const fails: number[] = [];
  for (let i = 0; i < steps.length - 1; i++) {
    if (!just(thm, steps[i]!, steps[i + 1]!, null)) fails.push(i);
  }
  if (fails.length === 0) console.log(`PASS protect ${thm} n=${steps.length}`);
  else console.log(`FAIL protect ${thm} n=${steps.length}: ${fails.join(',')}`);
}

// dump remaining 148 then fails detail
{
  const hyp = hypFor(148);
  const s = stepsFor(148, 'then');
  for (let i = 0; i < s.length - 1; i++) {
    if (!just(148, s[i]!, s[i + 1]!, hyp)) {
      console.log('fail', i);
      console.log(' A', ensure(s[i]!).slice(0, 160));
      console.log(' B', ensure(s[i + 1]!).slice(0, 160));
    }
  }
}
