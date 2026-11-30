# eox-chart

Render interactive charts from Vega-Lite or Vega specifications.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-chart--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-chart--primary)

This element is a framework-agnostic web component. See Storybook for [React, Angular, Svelte, and Vue examples](https://eox-a.github.io/EOxElements/?path=/docs/usage--docs#using-web-components-with-frameworks) and the [Jupyter notebook wrapper](https://eox-a.github.io/EOxElements/?path=/docs/about--docs#jupyter-wrapper).

## Quickstart

```sh
npm install @eox/chart
```

Add this to an HTML page in your Vite app to render a bar chart from inline data.

```html
<eox-chart></eox-chart>

<script type="module">
  import "@eox/chart";

  document.querySelector("eox-chart").spec = {
    $schema: "https://vega.github.io/schema/vega-lite/v5.json",
    data: {
      values: [
        { region: "North", count: 12 },
        { region: "South", count: 8 },
      ],
    },
    mark: { type: "bar", tooltip: true },
    encoding: {
      x: { field: "region", type: "nominal" },
      y: { field: "count", type: "quantitative" },
    },
  };
</script>
```

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/chart/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
