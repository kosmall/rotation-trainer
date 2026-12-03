// XP-weighted time over 40-50, 51-59 and 40-59 from a levelscen output (mean kills per hour per level), against A_SB_R1.
// Usage: tsx spans.mts <levelscen.json>
import { readFileSync } from 'node:fs';
import { W } from './lib.mts';
const d = JSON.parse(readFileSync(process.argv[2] as string, 'utf8')) as Record<string, { level: number; base: number; cells: { id: string; kph: number }[] }[]>;
const spans: [string, number, number][] = [['40-50', 40, 50], ['51-59', 51, 59], ['40-59', 40, 59]];
for (const [scen, rows] of Object.entries(d)) {
  const ids = rows[0]!.cells.map((c) => c.id);
  const parts = ids.map((id) => {
    const s = spans.map(([, f, t]) => {
      const rs = rows.filter((r) => r.level >= f && r.level <= t);
      const tb = rs.reduce((a, r) => a + W(r.level) / r.base, 0);
      const tx = rs.reduce((a, r) => a + W(r.level) / r.cells.find((c) => c.id === id)!.kph, 0);
      const pct = 100 * (tx / tb - 1);
      return `${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%`;
    });
    return `${id} ${s.join(' / ')}`;
  });
  console.log(`${scen}: time vs A_SB_R1 (40-50 / 51-59 / 40-59): ${parts.join(' | ')}`);
}
