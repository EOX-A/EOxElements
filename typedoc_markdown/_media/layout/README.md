# eox-layout

Arrange interface panels on a grid using `eox-layout-item` elements.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-layout--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-layout--primary)

This element is a framework-agnostic web component. See Storybook for [React, Angular, Svelte, and Vue examples](https://eox-a.github.io/EOxElements/?path=/docs/usage--docs#using-web-components-with-frameworks) and the [Jupyter notebook wrapper](https://eox-a.github.io/EOxElements/?path=/docs/about--docs#jupyter-wrapper).

## Quickstart

```sh
npm install @eox/layout
```

Add this to an HTML page in your Vite app. The coordinates and sizes are in grid units: the **Details** panel starts where the **Overview** panel ends.

```html
<eox-layout>
  <eox-layout-item x="0" y="0" w="4" h="2">Overview</eox-layout-item>
  <eox-layout-item x="4" y="0" w="4" h="2">Details</eox-layout-item>
</eox-layout>

<script type="module">
  import "@eox/layout";
</script>
```

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/layout/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
