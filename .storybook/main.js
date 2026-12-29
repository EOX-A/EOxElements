import { createRequire } from "node:module";
import { dirname, join } from "path";
/** @type { import('@storybook/web-components-vite').StorybookConfig } */
import { readCsf } from "storybook/internal/csf-tools";

const require = createRequire(import.meta.url);

const csfIndexer = {
  test: /(stories|story)\.(dev)\.(m?js|ts)x?$/,
  createIndex: async (fileName, options) =>
    (await readCsf(fileName, options)).parse().indexInputs,
};

const config = {
  stories: () => {
    let list = [
      "./About.mdx",
      "./Usage.mdx",
      "./Coding Agents.mdx",
      "../*.stories.@(js|jsx|mjs|ts|tsx)", // root level stoires (kitchen sink)
      // Only include stories from elements folders
      "../elements/**/stories/*.stories.@(js|jsx|mjs|ts|tsx)",
    ];
    if (process.env.NODE_ENV === "development") {
      list.push("*.stories.dev.@(js|jsx|mjs|ts|tsx)");
    }

    return list;
  },
  experimental_indexers: (existingIndexers) =>
    [csfIndexer].concat(existingIndexers || []),
  addons: [getAbsolutePath("@storybook/addon-docs")],
  features: {
    docgenServer: false,
  },
  managerEntries: [join(import.meta.dirname, "./custom-panels/manager.js")],
  framework: getAbsolutePath("@storybook/web-components-vite"),
  async viteFinal(config) {
    config.build = config.build || {};
    config.build.rollupOptions = config.build.rollupOptions || {};
    config.build.rollupOptions.output = config.build.rollupOptions.output || {};

    const manualChunksFn = (id) => {
      if (id.includes("@mdx-js/react")) {
        return "mdx-react";
      }
    };

    if (Array.isArray(config.build.rollupOptions.output)) {
      config.build.rollupOptions.output.forEach((opt) => {
        opt.manualChunks = manualChunksFn;
      });
    } else {
      config.build.rollupOptions.output.manualChunks = manualChunksFn;
    }
    return config;
  },
  docs: {
    toc: true,
  },
  staticDirs: [
    "./public",
    "../a2ui/public",
    "../elements/geosearch/stories/public/",
    "../elements/jsonform/stories/public/",
    "../elements/layercontrol/stories/public/",
    "../elements/map/stories/public/",
    "../elements/stacinfo/stories/public/",
    "../elements/storytelling/stories/public/",
    { from: "../elements/tour/dist", to: "/tour-dist" },
  ],
};
export default config;

function getAbsolutePath(value) {
  return dirname(require.resolve(join(value, "package.json")));
}
