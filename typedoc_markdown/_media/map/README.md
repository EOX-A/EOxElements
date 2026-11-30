# eox-map

Display an interactive OpenLayers map and configure its layers, view, and controls.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-map--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-map--primary)

This element is a framework-agnostic web component. See Storybook for [React, Angular, Svelte, and Vue examples](https://eox-a.github.io/EOxElements/?path=/docs/usage--docs#using-web-components-with-frameworks) and the [Jupyter notebook wrapper](https://eox-a.github.io/EOxElements/?path=/docs/about--docs#jupyter-wrapper).

## Quickstart

```sh
npm install @eox/map
```

Add this to an HTML page in your Vite app to show an OpenStreetMap basemap. Give the element an explicit height so the map is visible.

```html
<eox-map style="display: block; height: 320px"></eox-map>

<script type="module">
  import "@eox/map";

  const map = document.querySelector("eox-map");
  map.center = [16.37, 48.2];
  map.zoom = 10;
  map.layers = [{ type: "Tile", source: { type: "OSM" } }];
</script>
```

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/map/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
