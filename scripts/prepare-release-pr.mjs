// Temporary release PR wrapper; remove it and the direct release-please
// dependency once the stock action passes the checks in
// https://github.com/EOX-A/EOxElements/issues/2725.
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { GitHub, Manifest, registerPlugin } from "release-please";
import { ManifestPlugin } from "release-please/build/src/plugin.js";
import {
  assertWorkspaceLockfile,
  coReleasedRuntimeEdges,
  readWorkspaces,
  runtimePublishOrder,
  updateRuntimeMinimums,
} from "./release-workspaces.mjs";

/** @typedef {import('release-please/build/src/manifest.js').CandidateReleasePullRequest} Candidate */
/** @typedef {import('release-please/build/src/manifest.js').ManifestConfig} ManifestConfig */
/** @typedef {import('release-please/build/src/scm.js').ScmChangeSet} ChangeSet */
/** @typedef {import('./release-workspaces.mjs').RuntimeEdge} RuntimeEdge */

const lockfile = "package-lock.json";
const root = process.cwd();
const npmOptions = ["--ignore-scripts", "--no-audit", "--no-fund"];

/** @param {string} cwd @param {string[]} args */
function npm(cwd, args) {
  execFileSync("npm", [...npmOptions, ...args], { cwd, stdio: "inherit" });
}

/** @param {string} directory @param {string} path */
function readOptional(directory, path) {
  const file = join(directory, path);
  return existsSync(file) ? readFileSync(file, "utf8") : null;
}

/** @param {string} directory @param {ChangeSet} changes */
function applyCandidate(directory, changes) {
  for (const [path, { content, originalContent }] of changes) {
    const file = resolve(directory, path);
    const repoPath = relative(directory, file);
    if (!repoPath || repoPath === ".." || repoPath.startsWith("../")) {
      throw new Error(`Not a repository path: ${path}`);
    }
    if (readOptional(directory, path) !== (originalContent ?? null)) {
      throw new Error(
        `The release checkout is stale for ${path}. Rerun on the latest main.`,
      );
    }
    if (content === null)
      throw new Error(`Unexpected release candidate deletion: ${path}`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
}

/** @param {string} candidate @param {string} sandbox @param {RuntimeEdge[]} edges */
export function smokePackedConsumers(candidate, sandbox, edges) {
  if (!edges.length) return;
  const directory = join(sandbox, "packed-consumers");
  mkdirSync(directory);
  writeFileSync(
    join(directory, "package.json"),
    '{"name":"release-smoke","private":true}\n',
  );
  const workspaces = new Set(
    edges.flatMap(({ consumer, dependency }) => [consumer, dependency]),
  );
  const tarballs = [...workspaces].map(({ path, manifest }) => {
    const output = execFileSync(
      "npm",
      ["pack", "--json", "--ignore-scripts", "--pack-destination", directory],
      { cwd: join(candidate, path), encoding: "utf8" },
    );
    /** @type {{ filename: string, name: string, version: string }[]} */
    const [packed] = JSON.parse(output);
    if (
      !packed ||
      packed.name !== manifest.name ||
      packed.version !== manifest.version
    ) {
      throw new Error(`Unexpected package packed for ${path}`);
    }
    return join(directory, packed.filename);
  });

  npm(directory, [
    "install",
    "--userconfig",
    join(candidate, ".npmrc"),
    "--",
    ...tarballs,
  ]);
  /** @type {{ packages: Partial<Record<string, { version: string }>> }} */
  const { packages } = JSON.parse(
    readFileSync(join(directory, lockfile), "utf8"),
  );
  for (const { consumer, dependency } of edges) {
    const consumerPath = `node_modules/${consumer.manifest.name}`;
    const dependencyPath = `node_modules/${dependency.manifest.name}`;
    const resolved =
      packages[`${consumerPath}/${dependencyPath}`] ?? packages[dependencyPath];
    if (resolved?.version !== dependency.manifest.version) {
      throw new Error(
        `${consumer.manifest.name} did not install the staged ${dependency.manifest.name}@${dependency.manifest.version}`,
      );
    }
  }
}

/** @param {string} targetBranch @param {string} sha */
function assertCurrentCheckout(targetBranch, sha) {
  const ref = `refs/heads/${targetBranch}`;
  const [head] = execFileSync(
    "git",
    ["ls-remote", "--exit-code", "origin", ref],
    {
      cwd: root,
      encoding: "utf8",
    },
  ).split(/\s/);
  if (head !== sha)
    throw new Error(
      `The release checkout is stale. Rerun on the latest ${targetBranch}.`,
    );
}

class CoReleasedWorkspaces extends ManifestPlugin {
  /** @param {Candidate[]} candidates */
  async run(candidates) {
    if (!candidates.length) return candidates;
    const sha = execFileSync("git", ["rev-parse", "HEAD"], {
      cwd: root,
      encoding: "utf8",
    }).trim();
    assertCurrentCheckout(this.targetBranch, sha);
    const cache = join(root, "node_modules", ".cache");
    mkdirSync(cache, { recursive: true });
    const sandbox = mkdtempSync(join(cache, "release-please-"));
    const directory = join(sandbox, "candidate");
    mkdirSync(directory);
    this.logger.info(`Validating release candidate in ${sandbox}`);
    execFileSync(
      "bash",
      [
        "-o",
        "pipefail",
        "-c",
        'git archive --format=tar "$1" | tar -xf - -C "$2"',
        "release-candidate",
        sha,
        directory,
      ],
      { cwd: root },
    );

    const updates = candidates.flatMap(
      ({ pullRequest }) => pullRequest.updates,
    );
    const changes = await this.github.buildChangeSet(
      updates,
      this.targetBranch,
    );
    const originalLockfile = readOptional(directory, lockfile);
    applyCandidate(directory, changes);
    const workspaces = readWorkspaces(
      directory,
      candidates.map(({ path }) => path),
    );
    for (const [index, { path, manifest }] of workspaces.entries()) {
      if (
        manifest.version !== candidates[index].pullRequest.version?.toString()
      ) {
        throw new Error(`Unexpected release version in ${path}/package.json`);
      }
    }
    updateRuntimeMinimums(directory, workspaces);
    runtimePublishOrder(workspaces);
    npm(directory, ["install", "--package-lock-only"]);
    assertWorkspaceLockfile(
      directory,
      readWorkspaces(directory, Object.keys(this.repositoryConfig)),
    );
    npm(directory, ["ci"]);
    smokePackedConsumers(
      directory,
      sandbox,
      coReleasedRuntimeEdges(workspaces),
    );
    assertCurrentCheckout(this.targetBranch, sha);

    const lockfileContent = readFileSync(join(directory, lockfile), "utf8");
    for (const { path, pullRequest } of candidates) {
      const manifestPath = `${path}/package.json`;
      const manifestChange = changes.get(manifestPath);
      if (!manifestChange)
        throw new Error(`No generated update for ${manifestPath}`);
      const manifestContent = readFileSync(
        join(directory, manifestPath),
        "utf8",
      );
      pullRequest.updates = pullRequest.updates.filter(
        (update) => update.path !== manifestPath && update.path !== lockfile,
      );
      pullRequest.updates.push(
        replaceFile(
          manifestPath,
          manifestChange.originalContent,
          manifestContent,
        ),
      );
    }
    candidates[0].pullRequest.updates.push(
      replaceFile(lockfile, originalLockfile, lockfileContent),
    );
    return candidates;
  }
}

/** @param {string} path @param {string | null} original @param {string} content */
function replaceFile(path, original, content) {
  return {
    path,
    createIfMissing: false,
    updater: {
      /** @param {string | undefined} current */
      updateContent(current) {
        if ((current ?? null) !== original)
          throw new Error(`${path} changed while preparing the release PR`);
        return content;
      },
    },
  };
}

if (import.meta.main) {
  const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? "").split("/");
  const token = process.env.RELEASE_PLEASE_TOKEN;
  const targetBranch = process.env.GITHUB_REF_NAME;
  if (!owner || !repo || !token || targetBranch !== "main") {
    throw new Error(
      "Release PR preparation requires the GitHub repository, a token, and the main branch",
    );
  }
  // Do not pass the GitHub write token to git, npm, or other child processes.
  delete process.env.RELEASE_PLEASE_TOKEN;

  const pluginName = "co-released-workspaces";
  registerPlugin(
    pluginName,
    ({ github, targetBranch, repositoryConfig, logger }) =>
      new CoReleasedWorkspaces(github, targetBranch, repositoryConfig, logger),
  );
  // Only the PR writer loads the local plugin. The stock action handles tags.
  const configFile = "release-please-config.json";
  /** @type {ManifestConfig} */
  const { plugins = [] } = JSON.parse(readFileSync(configFile, "utf8"));
  const github = await GitHub.create({ owner, repo, token });
  const manifest = await Manifest.fromManifest(
    github,
    targetBranch,
    configFile,
    undefined,
    {
      plugins: [...plugins, pluginName],
      // The lockfile can change even when the release notes have not changed.
      alwaysUpdate: true,
    },
  );
  await manifest.createPullRequests();
}
