// Writes builds (builds.json format, order inline) as custom builds importable in the app ("Własny build" → Importuj).
// Usage: tsx exportcustom.mts <build.json> <name> <out.build.json>
import { readFileSync, writeFileSync } from 'node:fs';
const R = '/home/user/rotation-trainer/src/forever';
const { variantFromJson, picksAt } = await import(`${R}/builds.ts`);
const { parseBuild, exportBuild } = await import(`${R}/web/custom.ts`);
const [inPath, name, outPath] = process.argv.slice(2);
if (!inPath || !name || !outPath) throw new Error('usage: exportcustom.mts <build.json> <name> <out.build.json>');
const json = JSON.parse(readFileSync(inPath, 'utf8'));
const v = variantFromJson(json);
const data = parseBuild({ name, picks: picksAt(v, 60), rotation: v.rotation, filler: v.filler, rank: v.rank, pet: v.pet, sacrificed: v.sacrificed, ...(v.genes ? { genes: v.genes } : {}), ...(v.rules ? { rules: v.rules } : {}) });
writeFileSync(outPath, exportBuild(data) + '\n');
console.log(`${outPath}: ${data.picks.length} picks, ${data.rules?.length ?? 0} rule(s)`);
