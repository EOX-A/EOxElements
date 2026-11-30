import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const task = fileURLToPath(new URL("release-order.js", import.meta.url));

/** @param {string[]} paths */
function plan(paths) {
  return spawnSync(process.execPath, [task], {
    encoding: "utf8",
    env: { ...process.env, RELEASE_PATHS: JSON.stringify(paths) },
  });
}

/** @param {string} path */
function readJson(path) {
  return JSON.parse(
    readFileSync(new URL(`../${path}`, import.meta.url), "utf8"),
  );
}

test("publishes runtime dependencies first, with no duplicate packages", () => {
  const result = plan([
    "elements/layercontrol",
    "elements/map",
    "utils",
    "elements/layercontrol",
  ]);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), [
    "utils",
    "elements/layercontrol",
    "elements/map",
  ]);
});

test("does not publish dependencies outside the release batch", () => {
  const result = plan(["elements/map"]);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), ["elements/map"]);
});

test("rejects paths outside the release configuration", () => {
  const result = plan(["../some-package"]);
  assert.equal(result.status, 1);
  assert.match(
    result.stderr,
    /Expected a nonempty array of configured release paths/,
  );
});

test("keeps internal dev-only edges out of the release graph and preserves the utils runtime edge", () => {
  const { packages } = readJson("release-please-config.json");
  assert.equal(Object.hasOwn(packages, "."), false);
  const manifests = Object.keys(packages).map((path) =>
    readJson(`${path}/package.json`),
  );
  const workspaceNames = new Set(manifests.map(({ name }) => name));
  for (const { name, devDependencies } of manifests) {
    const internal = Object.keys(devDependencies ?? {}).filter((dependency) =>
      workspaceNames.has(dependency),
    );
    assert.deepEqual(
      internal,
      [],
      `${name} has internal devDependencies that trigger releases`,
    );
  }
  assert.ok(
    readJson("elements/map/package.json").dependencies["@eox/elements-utils"],
  );
});
