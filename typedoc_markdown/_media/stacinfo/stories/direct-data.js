/**
 * Passes an already-fetched STAC record directly to `eox-stacinfo` via the
 * `data` property (or as a stringified JSON `data` attribute), avoiding any
 * client-side `fetch()` call. This is ideal for sandboxed environments (such as
 * MCP Apps) or when STAC metadata is already available in memory.
 *
 * ```html
 * <eox-stacinfo></eox-stacinfo>
 * <script type="module">
 *   const el = document.querySelector("eox-stacinfo");
 *   el.header = ["title"];
 *   el.body = ["description"];
 *   el.featured = ["links"];
 *   el.data = {
 *     type: "Collection",
 *     id: "coastal-observations",
 *     title: "Coastal observations",
 *     description: "Example collection passed directly without fetch().",
 *     links: [
 *       {
 *         rel: "example",
 *         href: "https://example.com/data",
 *         title: "Example Dataset",
 *       },
 *     ],
 *   };
 * </script>
 * ```
 *
 * @returns {object} The story configuration with arguments for the component.
 */
const DirectDataStory = {
  args: {
    data: {
      stac_version: "1.0.0",
      type: "Collection",
      id: "coastal-observations",
      title: "Coastal observations (Direct Record)",
      description:
        "Example STAC collection passed directly via the `data` property without client-side `fetch()`.",
      license: "CC-BY-4.0",
      keywords: ["coastal", "observations", "stac"],
      links: [
        {
          rel: "example",
          href: "https://example.com/coastal-observations",
          title: "Explore Dataset",
          description: "Direct link to the coastal observations dataset.",
        },
      ],
    },
    header: ["title"],
    tags: ["keywords"],
    body: ["id", "license", "description"],
    featured: ["links"],
  },
};

export default DirectDataStory;
