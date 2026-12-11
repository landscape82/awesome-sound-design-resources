import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const labels = JSON.parse(readFileSync(new URL("../curation-labels.json", import.meta.url), "utf8"));
const repo = process.env.GH_REPO ?? "landscape82/awesome-sound-design-resources";
const apply = process.argv.includes("--apply");
const gh = (...args) => execFileSync("gh", [...args, "--repo", repo], { encoding: "utf8" });
const existing = new Map(JSON.parse(gh("label", "list", "--limit", "1000", "--json", "name,color,description")).map(l => [l.name, l]));
for (const label of labels) {
  const current = existing.get(label.name);
  if (current && current.color.toUpperCase() === label.color && current.description === label.description) {
    console.log("Unchanged:", label.name);
    continue;
  }
  console.log(current ? "Update:" : "Create:", label.name);
  if (!apply) continue;
  gh("label", current ? "edit" : "create", label.name, "--color", label.color, "--description", label.description);
}
if (!apply) console.log("Dry run only. Pass --apply to synchronize the curated labels.");
