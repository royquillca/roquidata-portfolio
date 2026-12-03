// Local audit: never prints secret values or matching source lines.
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { loadEnvConfig } = require(require.resolve("@next/env", { paths: [require.resolve("next/package.json")] }));

const git = (...args) => execFileSync("git", args, { maxBuffer: 100 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
const paths = buffer => buffer.toString().split("\0").filter(Boolean);
const findings = [];
const counts = { index: 0, workingTree: 0, browserAssets: 0 };
loadEnvConfig(process.cwd());
const values = Object.entries(process.env).filter(([key, value]) => /(?:PASSWORD|SECRET|API_KEY|PRIVATE_KEY|REFRESH_TOKEN|ACCESS_TOKEN)/i.test(key) && value?.length >= 12);
const secrets = [...new Set(values.flatMap(([, value]) => [value, value.replace(/\s/g, "")]).filter(value => value.length >= 12))];
const rules = [
  ["private-key", /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ["aws-access-key", /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/],
  ["github-token", /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b/],
  ["google-api-key", /\bAIza[A-Za-z0-9_-]{35}\b/],
  ["api-token", /\b(?:sk-(?:proj-)?[A-Za-z0-9_-]{30,}|re_[A-Za-z0-9]{24,})\b/],
];
function scan(content, label) {
  const text = content.toString("utf8");
  if (secrets.some(secret => text.includes(secret))) findings.push({ location: label, rule: "matches-configured-secret" });
  for (const [rule, pattern] of rules) if (pattern.test(text)) findings.push({ location: label, rule });
  // Report credential literals for review, excluding the intentional test fixtures.
  if (!label.includes("tests/")) {
    const lines = text.split(/\r?\n/);
    lines.forEach((line, index) => {
      if (/(?:appPassword|password|apiKey|clientSecret|refreshToken)\s*:\s*["'][^"']{12,}["']/i.test(line)) findings.push({ location: `${label}:${index + 1}`, rule: "credential-literal-review" });
    });
  }
}
function walk(directory) {
  if (!fs.existsSync(directory)) return;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.isFile()) { counts.browserAssets++; scan(fs.readFileSync(file), file); }
  }
}
try {
  const tracked = paths(git("ls-files", "-z"));
  for (const file of tracked) {
    if (/^\.env(?:\.|$)/.test(file) && file !== ".env.example") findings.push({ location: file, rule: "environment-file-tracked" });
    counts.index++; scan(git("show", `:${file}`), `index:${file}`);
  }
  for (const file of new Set([...tracked, ...paths(git("ls-files", "--others", "--exclude-standard", "-z"))])) {
    if (fs.existsSync(file) && fs.statSync(file).isFile()) { counts.workingTree++; scan(fs.readFileSync(file), `working-tree:${file}`); }
  }
  walk(".next/static");
  walk(".next/dev/static");
  // Search reachable commit patches without displaying them.
  const history = git("log", "--all", "--format=", "-p", "--no-ext-diff", "--no-renames");
  scan(history, "reachable-git-history");
  const envHistory = git("log", "--all", "--format=%h", "--", ".env", ".env.local", ".env.production", ".env.development").toString().trim();
  if (envHistory) findings.push({ location: "reachable-git-history", rule: "private-env-file-history-review" });
  let ignored = false;
  try { ignored = git("check-ignore", ".env.local").toString().trim() === ".env.local"; } catch { /* reported below */ }
  if (!ignored) findings.push({ location: ".env.local", rule: "private-env-not-ignored" });
  console.log(JSON.stringify({ configuredSecretsChecked: values.length, counts, historyChecked: true, localEnvIgnored: ignored, findings }, null, 2));
  process.exitCode = findings.length ? 1 : 0;
} catch {
  console.log("Audit incomplete. No secret values or source lines were printed.");
  process.exitCode = 2;
}
