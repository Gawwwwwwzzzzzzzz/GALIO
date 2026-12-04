import { matchupPlans, MIDLANE_IDS } from "./client/src/data/matchups.ts";

const rows: Record<string, number[][]> = {
  Domination: [[8112, 8128, 9923], [8126, 8139, 8143], [8137, 8140, 8141], [8135, 8105, 8106]],
  Sorcellerie: [[8214, 8229, 8230, 8992], [8224, 8226, 8275], [8210, 8234, 8233], [8237, 8232, 8236]],
  Volonté: [[8437, 8439, 8465], [8446, 8463, 8401], [8429, 8444, 8473], [8451, 8453, 8242]],
};
const errors: string[] = [];
for (const id of MIDLANE_IDS) if (!matchupPlans[id]) errors.push(`Plan manquant : ${id}`);
for (const [champion, plan] of Object.entries(matchupPlans)) {
  const page = plan.runePage;
  const primaryRows = rows[page.primaryName];
  const secondaryRows = rows[page.secondaryName];
  if (!primaryRows || !secondaryRows) { errors.push(`${champion}: arbre inconnu`); continue; }
  const primaryIds = [page.keystone.id, ...page.primaryRunes.map((rune) => rune.id)];
  if (primaryIds.length !== 4) errors.push(`${champion}: page principale incomplète`);
  const seen = new Set<number>();
  for (const id of primaryIds) {
    const row = primaryRows.findIndex((candidate) => candidate.includes(id));
    if (row < 0) errors.push(`${champion}: rune principale inconnue ${id}`);
    else if (seen.has(row)) errors.push(`${champion}: deux choix dans rangée principale ${row + 1}`);
    seen.add(row);
  }
  if (page.secondaryRunes.length !== 2) errors.push(`${champion}: secondaire incomplète`);
  const secondarySeen = new Set<number>();
  for (const rune of page.secondaryRunes) {
    const row = secondaryRows.findIndex((candidate) => candidate.includes(rune.id));
    if (row < 0) errors.push(`${champion}: rune secondaire inconnue ${rune.id}`);
    else if (secondarySeen.has(row)) errors.push(`${champion}: deux choix dans rangée secondaire ${row + 1}`);
    secondarySeen.add(row);
  }
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`${MIDLANE_IDS.length} plans; couverture complète, pages principales et secondaires valides par rangée.`);
