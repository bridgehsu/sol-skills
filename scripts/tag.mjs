#!/usr/bin/env node
/**
 * 按 package.json version（或 CLI 参数）打 git tag 并推送。
 *
 *   pnpm tag              # 用 package.json → v0.0.1
 *   pnpm tag 0.0.2        # 指定版本（同步写回 package.json）
 *   pnpm tag --dry-run    # 只打印，不执行
 *   pnpm tag --no-push    # 只本地打 tag，不 push
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkgPath = path.join(root, "package.json");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const noPush = args.includes("--no-push");
const versionArg = args.find((a) => !a.startsWith("-"));

const run = (cmd) => {
  console.log(`$ ${cmd}`);
  if (dryRun) return;
  execSync(cmd, { cwd: root, stdio: "inherit" });
};

const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
let version = (versionArg || pkg.version || "").replace(/^v/, "").trim();

if (!/^\d+\.\d+\.\d+(-[\w.-]+)?$/.test(version)) {
  console.error(
    `Invalid version: ${JSON.stringify(versionArg || pkg.version)}\n` +
      `Usage: pnpm tag [x.y.z] [--dry-run] [--no-push]`
  );
  process.exit(1);
}

if (versionArg && version !== pkg.version) {
  pkg.version = version;
  const next = `${JSON.stringify(pkg, null, 2)}\n`;
  console.log(`package.json version → ${version}`);
  if (!dryRun) fs.writeFileSync(pkgPath, next, "utf8");
}

const tag = `v${version}`;

try {
  const existing = execSync(`git tag -l ${tag}`, { cwd: root, encoding: "utf8" }).trim();
  if (existing) {
    console.error(`Tag already exists: ${tag}`);
    process.exit(1);
  }
} catch {
  /* ignore */
}

const status = execSync("git status --porcelain", { cwd: root, encoding: "utf8" }).trim();
if (status && versionArg) {
  run("git add package.json");
  run(`git commit -m "chore: release ${tag}"`);
} else if (status) {
  console.warn(
    "Working tree is dirty. Commit (or stash) before tagging, or pass an explicit version to auto-commit package.json bump."
  );
  process.exit(1);
}

run(`git tag -a ${tag} -m "Release ${tag}"`);
if (!noPush) {
  run("git push origin HEAD");
  run(`git push origin ${tag}`);
}

console.log(dryRun ? `[dry-run] would create ${tag}` : `Done: ${tag}`);
