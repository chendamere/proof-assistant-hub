import fs from 'fs';

const log = fs.readFileSync('engine/scripts/out/ch18-baseline.log', 'utf8');
const fails = [...log.matchAll(/^FAIL (Recursive_Function_Rc::\d+::[^\n]+)/gm)].map((m) => m[1]!);
const byThm = new Map<string, string[]>();
for (const f of fails) {
  const n = f.match(/^Recursive_Function_Rc::(\d+)::/)?.[1] ?? '?';
  if (!byThm.has(n)) byThm.set(n, []);
  byThm.get(n)!.push(f);
}
console.log('total FAIL lines', fails.length);
console.log('theorems', [...byThm.keys()].join(','));
for (const [n, list] of [...byThm.entries()].sort((a, b) => Number(a[0]) - Number(b[0]))) {
  console.log(`#${n} x${list.length}`);
  for (const l of list) {
    const step = l.match(/(base|then|flat) step (\d+)/)?.[0] ?? '';
    console.log(' ', step);
  }
}

const jsonlPath = 'engine/scripts/out/ch18-baseline.jsonl';
if (fs.existsSync(jsonlPath)) {
  const lines = fs
    .readFileSync(jsonlPath, 'utf8')
    .split(/\n/)
    .filter(Boolean)
    .map((l) => JSON.parse(l) as { ok?: boolean; key?: string; part?: string; step?: number; left?: string; right?: string });
  const bad = lines.filter((x) => x.ok === false);
  console.log('\njsonl fails', bad.length);
  for (const x of bad.slice(0, 8)) {
    console.log('---', x.key?.slice(0, 60), x.part, x.step);
    console.log(' L', (x.left ?? '').slice(0, 140));
    console.log(' R', (x.right ?? '').slice(0, 140));
  }
}
