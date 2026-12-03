import { readFileSync } from 'node:fs';
const R = '/home/user/rotation-trainer/src/forever';
const { variantFromJson, picksAt } = await import(`${R}/builds.ts`);
const { genesAt } = await import(`${R}/level-rules.ts`);
const { rotationLabel } = await import(`${R}/rotation-genes.ts`);
const { TALENT_BY_ID } = await import(`${R}/talents.ts`);
for (const p of process.argv.slice(2)) {
  const v = variantFromJson(JSON.parse(readFileSync(p, 'utf8')));
  console.log(`${v.id}: path 41-60: ${picksAt(v, 60).slice(31).map((id: string) => TALENT_BY_ID.get(id)?.name ?? id).join(', ')}`);
  for (const L of [40, 44, 45, 46, 48, 49, 57, 58, 59]) for (const m of [1, 2]) console.log(`  L${L} ${m} mob(s): ${rotationLabel(genesAt(v, L, m))}`);
}
