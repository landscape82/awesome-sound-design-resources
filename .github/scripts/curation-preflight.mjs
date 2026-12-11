import { readFileSync, appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const entry = /^[+-]- \*\*\[.+?\]\((\S+?)\)\*\*/;
const fields = [
  ["Creative or technical value", "Creative or technical value"],
  ["Differentiation", "Differentiation"],
  ["Evidence", "Evidence"],
  ["Affiliation", "Affiliation"],
  ["Dependencies", "Dependencies"],
];

export function addedResourceCount(patch = "") {
  const additions = new Set(), removals = new Set();
  for (const line of patch.split("\n")) {
    const match = line.match(entry);
    if (!match) continue;
    (line.startsWith("+") ? additions : removals).add(match[1]);
  }
  return [...additions].filter(url => !removals.has(url)).length;
}

export function assess(body = "", patch = "") {
  const count = addedResourceCount(patch);
  if (!count) return { count, missing: [], acknowledged: false };
  const missing = fields.filter(([field]) => {
    const line = body.split("\n").find(l => l.trimStart().startsWith("**" + field + ":**"));
    if (!line) return true;
    const value = line.split(":**").slice(1).join(":**").trim();
    return !value || /^(What |How |Link to |Disclose |If relevant,)/i.test(value);
  }).map(([, name]) => name);
  const acknowledged = /^- \[[xX]\].*Editorial & Curation Policy/m.test(body);
  return { count, missing, acknowledged };
}

export function render(result) {
  if (!result.count) return "## Editorial preflight\n\nNo new resource URL detected in the available README patch. Maintenance-only changes do not require editorial answers.\n";
  const missing = result.missing.length ? result.missing.join(", ") : "None detected";
  return [
    "## Editorial preflight",
    "",
    "New resource URLs detected: " + result.count,
    "Potentially missing answers: " + missing,
    "Policy acknowledgment detected: " + (result.acknowledged ? "Yes" : "No"),
    "",
    "This is a format-only advisory check, not a quality assessment. A human maintainer must verify evidence, relevance and originality. No labels, comments, votes or decisions are applied automatically.",
    "",
  ].join("\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  const pages = JSON.parse(readFileSync(process.argv[2], "utf8"));
  const readme = pages.flat().find(f => f.filename === "README.md");
  const summary = readme && !readme.patch
    ? "## Editorial preflight\n\nREADME changed but the patch is unavailable. Manual review required.\n"
    : render(assess(event.pull_request?.body ?? "", readme?.patch ?? ""));
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
}
