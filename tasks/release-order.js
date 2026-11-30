import { readFileSync } from "node:fs";

/** @param {string} path */
function readJson(path) {
  return JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
}

const { packages } = readJson("../release-please-config.json");
const paths = JSON.parse(process.env.RELEASE_PATHS ?? "null");
if (
  !Array.isArray(paths) ||
  paths.length === 0 ||
  !paths.every(
    (path) => typeof path === "string" && Object.hasOwn(packages, path),
  )
) {
  throw new Error("Expected a nonempty array of configured release paths");
}

/** @type {Map<string, { path: string, dependencies: string[] }>} */
const releases = new Map();
for (const path of new Set(paths)) {
  const manifest = readJson(`../${path}/package.json`);
  if (!manifest.name || manifest.private || releases.has(manifest.name)) {
    throw new Error(`Expected a unique public package at ${path}`);
  }
  releases.set(manifest.name, {
    path,
    dependencies: Object.keys(manifest.dependencies ?? {}),
  });
}

/** @type {Set<string>} */
const visiting = new Set();
/** @type {Set<string>} */
const ordered = new Set();

/** @param {string} name */
function visit(name) {
  const release = releases.get(name);
  if (!release || ordered.has(release.path)) return;
  if (visiting.has(name)) {
    throw new Error(
      `Cycle in release dependencies: ${[...visiting, name].join(" -> ")}`,
    );
  }

  visiting.add(name);
  for (const dependency of release.dependencies) visit(dependency);
  visiting.delete(name);
  ordered.add(release.path);
}

for (const name of releases.keys()) visit(name);
process.stdout.write(JSON.stringify([...ordered]));
