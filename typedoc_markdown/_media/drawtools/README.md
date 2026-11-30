# eox-drawtools

Draw and edit geographic features directly on a map.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-drawtools--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-drawtools--primary)

This element is a framework-agnostic web component. See Storybook for [React, Angular, Svelte, and Vue examples](https://eox-a.github.io/EOxElements/?path=/docs/usage--docs#using-web-components-with-frameworks) and the [Jupyter notebook wrapper](https://eox-a.github.io/EOxElements/?path=/docs/about--docs#jupyter-wrapper).

## Quickstart

```sh
npm install @eox/map @eox/drawtools
```

Add this to an HTML page in your Vite app. Select **Draw**, then click the map to place a point.

```html
<eox-drawtools for="#map" type="Point"></eox-drawtools>
<eox-map id="map" style="display: block; height: 320px"></eox-map>

<script type="module">
  import "@eox/map";
  import "@eox/drawtools";

  document.querySelector("#map").layers = [
    { type: "Tile", source: { type: "OSM" } },
  ];
</script>
```

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/drawtools/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
