import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { smokePackedConsumers } from "./prepare-release-pr.mjs";
import {
  assertWorkspaceLockfile,
  coReleasedRuntimeEdges,
  readWorkspaces,
  runtimePublishOrder,
  updateRuntimeMinimums,
} from "./release-workspaces.mjs";

const utils = "@release-fixture/utils";
const map = "@release-fixture/map";
const layercontrol = "@release-fixture/layercontrol";
const peerFields = {
  peerDependencies: { [map]: "*" },
  devDependencies: { [map]: "^2.12.0" },
};

/** @param {string} directory @param {string[]} args */
function npm(directory, args) {
  execFileSync(
    "npm",
    [...args, "--ignore-scripts", "--no-audit", "--no-fund", "--offline"],
    { cwd: directory },
  );
}

/** @param {string} file @param {object} json */
function writeJson(file, json) {
  writeFileSync(file, `${JSON.stringify(json, null, 2)}\n`);
}

function fixture() {
  const cache = resolve("node_modules/.cache");
  mkdirSync(cache, { recursive: true });
  const sandbox = mkdtempSync(join(cache, "release-test-"));
  const root = join(sandbox, "candidate");
  mkdirSync(root);
  writeFileSync(join(root, ".npmrc"), "offline=true\n");
  writeJson(join(root, "package.json"), {
    name: "release-fixture",
    private: true,
    workspaces: ["packages/*"],
  });
  /** @param {string} path @param {object} manifest */
  function writeWorkspace(path, manifest) {
    mkdirSync(join(root, path), { recursive: true });
    writeJson(join(root, path, "package.json"), manifest);
  }
  writeWorkspace("packages/utils", { name: utils, version: "1.3.0" });
  writeWorkspace("packages/map", {
    name: map,
    version: "2.12.0",
    dependencies: { [utils]: "^1.3.0" },
  });
  writeWorkspace("packages/layercontrol", {
    name: layercontrol,
    version: "1.11.1",
    dependencies: { [utils]: "^1.3.0" },
    ...peerFields,
  });
  writeWorkspace("packages/chart", {
    name: "@release-fixture/chart",
    version: "1.3.0",
    dependencies: { [utils]: "^1.3.0" },
  });
  npm(root, ["install", "--package-lock-only"]);
  return { root, sandbox, writeWorkspace };
}

/** @param {string} root @param {string} path */
function workspaceLockEntry(root, path) {
  return JSON.parse(readFileSync(join(root, "package-lock.json"), "utf8"))
    .packages[path];
}

test("a GeoZarr-style batch raises only the selected runtime consumers and can install packed packages", () => {
  const { root, sandbox, writeWorkspace } = fixture();
  writeWorkspace("packages/utils", { name: utils, version: "1.3.1" });
  writeWorkspace("packages/map", {
    name: map,
    version: "2.12.1",
    dependencies: { [utils]: "^1.3.0" },
  });
  writeWorkspace("packages/layercontrol", {
    name: layercontrol,
    version: "1.11.2",
    dependencies: { [utils]: "^1.3.0" },
    ...peerFields,
  });

  const paths = ["packages/layercontrol", "packages/map", "packages/utils"];
  const workspaces = readWorkspaces(root, paths);
  updateRuntimeMinimums(root, workspaces);
  assert.deepEqual(runtimePublishOrder(workspaces), [
    "packages/utils",
    "packages/layercontrol",
    "packages/map",
  ]);
  npm(root, ["install", "--package-lock-only"]);
  assertWorkspaceLockfile(
    root,
    readWorkspaces(root, [...paths, "packages/chart"]),
  );
  npm(root, ["ci"]);
  smokePackedConsumers(root, sandbox, coReleasedRuntimeEdges(workspaces));

  for (const path of paths.slice(0, 2)) {
    assert.deepEqual(readWorkspaces(root, [path])[0].manifest.dependencies, {
      [utils]: "^1.3.1",
    });
    assert.deepEqual(workspaceLockEntry(root, path).dependencies, {
      [utils]: "^1.3.1",
    });
  }
  const layerLock = workspaceLockEntry(root, "packages/layercontrol");
  assert.deepEqual(layerLock.peerDependencies, peerFields.peerDependencies);
  assert.deepEqual(layerLock.devDependencies, peerFields.devDependencies);
  const chart = workspaceLockEntry(root, "packages/chart");
  assert.equal(chart.version, "1.3.0");
  assert.deepEqual(chart.dependencies, { [utils]: "^1.3.0" });
});

test("a utils-only release does not update a compatible consumer", () => {
  const { root, writeWorkspace } = fixture();
  writeWorkspace("packages/utils", { name: utils, version: "1.3.1" });
  const paths = ["packages/utils"];
  const workspaces = readWorkspaces(root, paths);
  updateRuntimeMinimums(root, workspaces);
  assert.deepEqual(runtimePublishOrder(workspaces), paths);
  npm(root, ["install", "--package-lock-only"]);
  assert.equal(workspaceLockEntry(root, "packages/utils").version, "1.3.1");
  assert.deepEqual(workspaceLockEntry(root, "packages/map").dependencies, {
    [utils]: "^1.3.0",
  });
});

test("raising a compatible runtime minimum preserves its existing upper bound", () => {
  const { root, writeWorkspace } = fixture();
  writeWorkspace("packages/utils", { name: utils, version: "1.3.1" });
  writeWorkspace("packages/map", {
    name: map,
    version: "2.12.1",
    dependencies: { [utils]: ">=1.3.0 <1.4.0" },
  });
  const paths = ["packages/map", "packages/utils"];
  updateRuntimeMinimums(root, readWorkspaces(root, paths));
  assert.equal(
    readWorkspaces(root, paths)[0].manifest.dependencies?.[utils],
    ">=1.3.1 <1.4.0",
  );
});

test("an incompatible internal range in the same release batch requires review", () => {
  const { root, writeWorkspace } = fixture();
  writeWorkspace("packages/utils", { name: utils, version: "2.0.0" });
  const workspaces = readWorkspaces(root, ["packages/map", "packages/utils"]);
  assert.throws(
    () => updateRuntimeMinimums(root, workspaces),
    /Review the dependency range/,
  );
});
