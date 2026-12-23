import { defineConfig } from "cypress";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pathsChanged = process.env.CI_PATHS_CHANGED;

// by default all component tests are run
let specPatternComponentTests = ["**/*.cy.{js,jsx,ts,tsx}"];
if (pathsChanged) {
  const changed = pathsChanged.split("\n");
  // if cypress folder changed, always run all component tests
  if (!changed.some((item) => item.startsWith("cypress"))) {
    // otherwise filter the tests to run specs only for that component based on list of changed paths
    const filteredElementsFolders = changed
      .filter((filePath) => filePath.startsWith("elements/"))
      .map((filePath) => filePath.split("/")[1]);
    const hasA2ui = changed.some((filePath) => filePath.startsWith("a2ui/"));
    const uniqueElementFolders = [...new Set(filteredElementsFolders)];
    // if only one folder was modified update spec
    if (uniqueElementFolders.length > 0) {
      specPatternComponentTests = uniqueElementFolders.map(
        (item) => `elements/${item}/**/*.cy.{js,jsx,ts,tsx}`,
      );
      if (hasA2ui) {
        specPatternComponentTests.push("a2ui/**/*.cy.{js,jsx,ts,tsx}");
      }
    } else if (hasA2ui) {
      specPatternComponentTests = ["a2ui/**/*.cy.{js,jsx,ts,tsx}"];
    }
  }
}
export default defineConfig({
  expose: {
    CI_PATHS_CHANGED: pathsChanged,
    codeCoverage: {
      exclude: [
        "cypress/**/*.*",
        "**/stories/**/*.*",
        "**/*.stories.js",
        "**/*.stories.ts",
      ],
    },
  },
  e2e: {
    // specPattern: "**/*.cy.{js,jsx,ts,tsx}",
    supportFile: "cypress/support/e2e.js",
    experimentalRunAllSpecs: true,
    numTestsKeptInMemory: 1,
    setupNodeEvents(on, config) {
      on("before:browser:launch", (browser, launchOptions) => {
        if (browser.family === "chromium" && browser.name !== "electron") {
          launchOptions.args.push(
            "--enable-unsafe-swiftshader",
            "--disable-dev-shm-usage",
            "--max-active-webgl-contexts=4",
          );
        }
        return launchOptions;
      });
      return config;
    },
  },
  component: {
    supportFile: "cypress/support/component.js",
    numTestsKeptInMemory: 1,
    setupNodeEvents(on, config) {
      require("@cypress/code-coverage/task")(on, config);
      on("before:browser:launch", (browser, launchOptions) => {
        if (browser.family === "chromium" && browser.name !== "electron") {
          launchOptions.args.push(
            "--enable-unsafe-swiftshader",
            "--disable-dev-shm-usage",
            "--max-active-webgl-contexts=4",
          );
        }
        return launchOptions;
      });
      return config;
    },
    devServer: {
      bundler: "vite",
      viteConfig: {
        optimizeDeps: {
          exclude: ["@openglobus/og"],
        },
        plugins: [
          {
            name: "skip-node-modules-cypress-sourcemap",
            configResolved(resolvedConfig) {
              const cypressSourcemap = resolvedConfig.plugins.find(
                (plugin) => plugin.name === "cypress:sourcemap",
              );
              if (typeof cypressSourcemap?.transform === "function") {
                const originalTransform = cypressSourcemap.transform;
                cypressSourcemap.transform = function (code, id, options) {
                  if (id.includes("/node_modules/")) {
                    return;
                  }
                  return originalTransform.call(this, code, id, options);
                };
              }
            },
          },
        ],
      },
    },
    fixturesFolder: "./elements", // changes fixture folder location from ./cypress/fixtures for component tests
    specPattern: specPatternComponentTests,
    indexHtmlFile: "cypress/support/component-index.html",
  },
  retries: {
    runMode: 2,
  },
});
