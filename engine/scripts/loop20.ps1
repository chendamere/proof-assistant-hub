param([int]$thm,[int]$max=600)
for($r=0;$r -lt 6;$r++){
  $o = npx tsx engine/scripts/ch20-autofix.ts $thm --max=$max --apply 2>&1 | Tee-Object -Variable o2 | % { $_ }
  $o | Select-String -Pattern 'hop|mismatch|applied|NOT| [AB] ' | % { $_.Line }
  if(-not ($o | Select-String 'applied [1-9]')){ break }
  node scripts/extract-proof-steps.js | Out-Null; node scripts/extract-induction.js | Out-Null
}
