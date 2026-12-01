import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import semver from "semver";

const runtimeKinds = /** @type {const} */ ([
  "dependencies",
  "optionalDependencies",
]);

/**
 * @typedef {{
 *   name: string,
 *   version: string,
 *   dependencies?: Record<string, string>,
 *   optionalDependencies?: Record<string, string>,
 *   devDependencies?: Record<string, string>,
 *   peerDependencies?: Record<string, string>,
 * }} WorkspaceManifest
 * @typedef {{ path: string, manifest: WorkspaceManifest }} Workspace
 * @typedef {{ consumer: Workspace, dependency: Workspace }} RuntimeEdge
 */

/** @param {string} root @param {string[]} paths @returns {Workspace[]} */
export function readWorkspaces(root, paths) {
  return paths.map((path) => ({
    path,
    manifest: JSON.parse(
      readFileSync(join(root, path, "package.json"), "utf8"),
    ),
  }));
}

/** @param {Workspace[]} workspaces */
function indexWorkspaces(workspaces) {
  const byName = new Map(workspaces.map((item) => [item.manifest.name, item]));
  if (byName.size !== workspaces.length) {
    throw new Error("Duplicate workspace package names in the release batch");
  }
  return byName;
}

/** @param {Workspace[]} workspaces @returns {RuntimeEdge[]} */
export function coReleasedRuntimeEdges(workspaces) {
  const byName = indexWorkspaces(workspaces);
  return workspaces.flatMap((consumer) => {
    const names = new Set(
      runtimeKinds.flatMap((kind) =>
        Object.keys(consumer.manifest[kind] ?? {}),
      ),
    );
    return [...names].flatMap((name) => {
      const dependency = byName.get(name);
      return dependency ? [{ consumer, dependency }] : [];
    });
  });
}

/** @param {string} range @param {string} version */
function raiseMinimum(range, version) {
  const minimum = semver.minVersion(range);
  if (minimum && semver.gte(minimum, version)) return range;

  // Keep the familiar form for simple caret and tilde ranges. For other
  // ranges, intersect each alternative so existing upper bounds survive.
  const prefix = range[0];
  if ((prefix === "^" || prefix === "~") && semver.valid(range.slice(1))) {
    return `${prefix}${version}`;
  }
  return new semver.Range(range).set
    .map((comparators) => {
      const remaining = comparators.filter(
        ({ value, operator, semver: bound }) => {
          if (!value) return false;
          if (operator === ">=" && semver.lte(bound, version)) return false;
          if (operator === ">" && semver.lt(bound, version)) return false;
          return true;
        },
      );
      return [`>=${version}`, ...remaining.map(({ value }) => value)].join(" ");
    })
    .join(" || ");
}

/** @param {string} root @param {Workspace[]} workspaces */
export function updateRuntimeMinimums(root, workspaces) {
  const changedPaths = new Set();
  for (const { consumer, dependency } of coReleasedRuntimeEdges(workspaces)) {
    const { name, version } = dependency.manifest;
    for (const kind of runtimeKinds) {
      const ranges = consumer.manifest[kind];
      if (!ranges) continue;
      const current = ranges[name];
      if (current === undefined) continue;
      if (!semver.satisfies(version, current)) {
        throw new Error(
          `${consumer.manifest.name} declares ${name}@${current}, but ${version} is in the release batch. Review the dependency range before releasing both packages.`,
        );
      }
      const updated = raiseMinimum(current, version);
      if (updated === current) continue;
      ranges[name] = updated;
      changedPaths.add(consumer.path);
    }
  }

  for (const { path, manifest } of workspaces) {
    if (changedPaths.has(path)) {
      writeFileSync(
        join(root, path, "package.json"),
        `${JSON.stringify(manifest, null, 2)}\n`,
      );
    }
  }
}

/** @param {string} root @param {Workspace[]} workspaces */
export function assertWorkspaceLockfile(root, workspaces) {
  /** @type {{ packages: Partial<Record<string, WorkspaceManifest>> }} */
  const { packages } = JSON.parse(
    readFileSync(join(root, "package-lock.json"), "utf8"),
  );
  const dependencyKinds = /** @type {const} */ ([
    ...runtimeKinds,
    "devDependencies",
    "peerDependencies",
  ]);
  for (const { path, manifest } of workspaces) {
    const locked = packages[path];
    if (locked?.version !== manifest.version) {
      throw new Error(`package-lock.json has an incorrect version for ${path}`);
    }
    for (const kind of dependencyKinds) {
      if (!isDeepStrictEqual(locked[kind] ?? {}, manifest[kind] ?? {})) {
        throw new Error(
          `package-lock.json disagrees with ${path}/package.json on ${kind}`,
        );
      }
    }
  }
}

/** @param {Workspace[]} workspaces @returns {string[]} */
export function runtimePublishOrder(workspaces) {
  const edges = coReleasedRuntimeEdges(workspaces);
  const pending = new Set(workspaces);
  const order = [];
  while (pending.size) {
    const ready = [...pending].filter(
      (consumer) =>
        !edges.some(
          (edge) => edge.consumer === consumer && pending.has(edge.dependency),
        ),
    );
    if (!ready.length) {
      throw new Error(
        `Cyclic runtime dependencies in the release batch: ${[...pending].map(({ path }) => path).join(", ")}`,
      );
    }
    for (const item of ready) {
      pending.delete(item);
      order.push(item.path);
    }
  }
  return order;
}
