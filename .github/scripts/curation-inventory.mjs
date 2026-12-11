import { readFileSync, appendFileSync } from "node:fs";
import { parseReadme } from "./parse-readme.mjs";

const { entries } = parseReadme(readFileSync("README.md", "utf8"));
const candidates = entries.filter(e => /\b(archived|discontinued|unmaintained|deprecated|no longer (?:maintained|developed))\b/i.test(e.description));
const escape = value => String(value).replace(/[\r\n]/g, " ").replace(/[|]/g, "\\|").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const lines = [
  "## Monthly curation inventory",
  "",
  "Entries: " + entries.length,
  "",
  "### Entries already described as potentially inactive",
  "",
  "These are review candidates, not findings of abandonment. Historically significant tools may remain.",
  "",
  "| Resource | Section | Current description |",
  "| --- | --- | --- |",
  ...candidates.map(e => "| " + [e.name, e.section, e.description].map(escape).join(" | ") + " |"),
  "",
  "### Maintainer review",
  "",
  "- Check existing weekly link-check findings.",
  "- Verify maintenance, licensing, pricing and availability where applicable.",
  "- Review categories for redundancy and distinctive creative value.",
  "- Retain historically significant resources when appropriate.",
  "- Make any removals or corrections via a separately reviewed pull request.",
  "",
];
const report = lines.join("\n");
console.log(report);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
