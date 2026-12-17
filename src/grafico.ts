import { archive, demoRecords } from "./core.ts";
export function chartSvg(): string {
  const s = archive(demoRecords());
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 420" font-family="sans-serif">\n` +
    `<rect width="900" height="420" fill="#140e06"/>\n` +
    `<text x="40" y="48" font-size="26" font-weight="bold" fill="#fef9ec">ARA 1377 — Folklore Archive · preservation score</text>\n`;
  s.items.forEach((it, i) => {
    const y = 84 + i * 52; const w = Math.round(it.score * 5.2);
    out += `<text x="40" y="${y + 18}" font-size="15" fill="#d9c39a">${it.name}</text>\n`;
    out += `<rect x="330" y="${y}" width="${w}" height="24" rx="12" fill="#d6a35c"/>\n`;
    out += `<text x="${342 + w}" y="${y + 18}" font-size="16" fill="#fef9ec">${it.score.toFixed(1)}</text>\n`;
  });
  return out + "</svg>\n";
}
