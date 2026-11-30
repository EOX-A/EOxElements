# eox-layercontrol

List and manage the layers of a map so users can show, hide, and inspect them.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-layercontrol--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-layercontrol--primary)

This element is a framework-agnostic web component. See Storybook for [React, Angular, Svelte, and Vue examples](https://eox-a.github.io/EOxElements/?path=/docs/usage--docs#using-web-components-with-frameworks) and the [Jupyter notebook wrapper](https://eox-a.github.io/EOxElements/?path=/docs/about--docs#jupyter-wrapper).

## Quickstart

```sh
npm install @eox/map @eox/layercontrol
```

Add this to an HTML page in your Vite app. Use the visibility control next to **OpenStreetMap** to toggle the layer.

```html
<eox-map id="map" style="display: block; height: 320px"></eox-map>
<eox-layercontrol for="#map"></eox-layercontrol>

<script type="module">
  import "@eox/map";
  import "@eox/layercontrol";

  document.querySelector("#map").layers = [
    {
      type: "Tile",
      properties: { id: "osm", title: "OpenStreetMap" },
      source: { type: "OSM" },
    },
  ];
</script>
```

For a native OpenLayers map, set the target element’s `map` property to your OpenLayers `Map` instance and point the layer control’s `for` selector at that element.

## Layer behavior examples

- [Optional layers](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-layercontrol--optional-layers)
- [Mutually exclusive layers](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-layercontrol--exclusive-layers)
- [Initially expanded layers](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-layercontrol--expanded-layers)
- [Layers hidden from the control](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-layercontrol--hidden-layers)

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/layercontrol/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
