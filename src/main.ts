import { readFileSync, writeFileSync } from "node:fs";
import { archive, demoRecords, type Summary } from "./core.ts";
import { chartSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

function show(s: Summary, lang: string): void {
  const titles: Record<string, string> = {
    en: "ARA 1377 — Folklore Archive (demo, 2026-12-17)",
    pt: "ARA 1377 — Arquivo de Folclore (demo, 2026-12-17)",
    es: "ARA 1377 — Archivo de Folclore (demo, 2026-12-17)",
  };
  console.log(titles[lang] ?? titles.en);
  for (const i of s.items) {
    console.log(`- ${i.name.padEnd(38)} score ${i.score.toFixed(1).padStart(5)}  ${i.status.padEnd(10)} ${i.meta}`);
  }
  console.log(`${s.count} records · mean score ${s.mean_score.toFixed(1)} · ${s.flagged} urgent · ${s.duplicates} in duplicate groups · top ${s.top}`);
}
const args = process.argv.slice(2);
const langIdx = args.indexOf("--lang");
const lang = langIdx >= 0 ? args[langIdx + 1] : "en";
const cmd = args[0] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1377 1.0.0");
  else if (cmd === "demo") show(archive(demoRecords()), lang);
  else if (cmd === "archive") {
    if (!args[1]) { console.error("usage: ara1377 archive exemplo/dados.json"); process.exit(2); }
    show(archive(JSON.parse(readFileSync(args[1], "utf-8")).records), lang);
  } else if (cmd === "grafico") {
    if (args[1]) { writeFileSync(args[1], chartSvg()); console.log("wrote", args[1]); }
    else process.stdout.write(chartSvg());
  } else if (cmd === "serve") serve();
  else { console.error("commands: demo | archive <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]"); process.exit(2); }
} catch (e: any) {
  console.error(String(e.message ?? e)); process.exit(1);
}
