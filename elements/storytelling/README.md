# eox-storytelling

Render Markdown narratives that can include maps, charts, and other interactive elements.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-storytelling--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-storytelling--primary)
- [Published narratives](https://eoxhub-workspaces.github.io/preview-narratives/?preview_url=https://esa-eodashboards.github.io/eodashboard-narratives/)

This element is a framework-agnostic web component. See Storybook for [React, Angular, Svelte, and Vue examples](https://eox-a.github.io/EOxElements/?path=/docs/usage--docs#using-web-components-with-frameworks) and the [Jupyter notebook wrapper](https://eox-a.github.io/EOxElements/?path=/docs/about--docs#jupyter-wrapper).

## Quickstart

```sh
npm install @eox/storytelling
```

Add this to an HTML page in your Vite app to render a short Markdown story.

```html
<eox-storytelling></eox-storytelling>

<script type="module">
  import "@eox/storytelling";

  document.querySelector("eox-storytelling").markdown =
    "## Mapping the coast\n\nSatellite images reveal how shorelines change over time.";
</script>
```

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/storytelling/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
