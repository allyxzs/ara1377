// Preservation core: metadata completeness (8 fields) + checksum + age - duplicate penalty.
export interface FolkloreRecord {
  id: string; title: string; year: number; media: string;
  fields_present: number; checksum: boolean;
}
export interface Item { name: string; score: number; status: string; meta: string; }
export interface Summary {
  count: number; mean_score: number; top: string; flagged: number;
  duplicates: number; items: Item[];
}
export const TOTAL_FIELDS = 8;
export function normalizeTitle(t: string): string {
  return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
}
export function tier(score: number): string {
  return score >= 80 ? "preserved" : score >= 50 ? "at_risk" : "urgent";
}
export function recordScore(rec: FolkloreRecord, duplicate: boolean): number {
  const base = (rec.fields_present / TOTAL_FIELDS) * 70
    + (rec.checksum ? 20 : 0)
    + (rec.year >= 1900 ? 10 : rec.year > 0 ? 5 : 0)
    - (duplicate ? 15 : 0);
  return Math.round(Math.max(0, Math.min(100, base)) * 10) / 10;
}
export function demoRecords(): FolkloreRecord[] {
  return [
    { id: "FOLK-001", title: "River Serpent Interview", year: 1987, media: "audio", fields_present: 8, checksum: true },
    { id: "FOLK-002", title: "Forest Guardian Songs", year: 1994, media: "audio", fields_present: 7, checksum: true },
    { id: "FOLK-003", title: "river serpent interview", year: 1987, media: "audio", fields_present: 5, checksum: false },
    { id: "FOLK-004", title: "Drought Procession Photos", year: 1962, media: "photo", fields_present: 4, checksum: false },
    { id: "FOLK-005", title: "Pampas Ghost Light Notes", year: 2008, media: "text", fields_present: 8, checksum: true },
    { id: "FOLK-006", title: "Unlabelled Reel 12", year: 0, media: "film", fields_present: 1, checksum: false },
  ];
}
export function archive(records: FolkloreRecord[]): Summary {
  if (!Array.isArray(records) || records.length === 0) throw new Error("no records");
  const seen = new Map<string, number>();
  for (const rec of records) {
    if (!rec.title || rec.fields_present < 0 || rec.fields_present > TOTAL_FIELDS) {
      throw new Error("record needs title and fields_present 0..8");
    }
    const key = normalizeTitle(rec.title);
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  let duplicates = 0;
  const items: Item[] = records.map((rec) => {
    const dup = (seen.get(normalizeTitle(rec.title)) ?? 0) > 1;
    if (dup) duplicates++;
    const score = recordScore(rec, dup);
    return { name: `${rec.id} ${rec.title}`, score, status: tier(score),
             meta: `${rec.media} · ${rec.year || "?"} · ${rec.fields_present}/8 fields${rec.checksum ? " · checksum" : ""}${dup ? " · duplicate" : ""}` };
  }).sort((x, y) => y.score - x.score || x.name.localeCompare(y.name));
  const mean = Math.round((items.reduce((s, i) => s + i.score, 0) / items.length) * 10) / 10;
  return { count: items.length, mean_score: mean, top: items[0].name,
           flagged: items.filter((i) => i.status === "urgent").length, duplicates, items };
}
