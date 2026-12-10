// Fails if the page lost a button or a button points nowhere.
import { readFileSync } from "node:fs";
const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const links = [...html.matchAll(/<a href="([^"]*)"[^>]*>([^<]*)<\/a>/g)].map((m) => [m[2].trim(), m[1]]);
const errors = [];
for (const name of ["VISUALS", "MUSIC"]) {
  const link = links.find(([text]) => text === name);
  if (!link) errors.push(`${name} button is missing`);
  else if (!/^https:\/\/\S+$/.test(link[1])) errors.push(`${name} must link to an https:// address, not "${link[1]}"`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("ok:", links.map(([t, h]) => `${t} -> ${h}`).join(", "));
