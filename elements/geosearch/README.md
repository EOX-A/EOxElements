# eox-geosearch

Search for geographic places and zoom a map to the selected result.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-geosearch--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-geosearch--primary)

This element is a framework-agnostic web component. See Storybook for [React, Angular, Svelte, and Vue examples](https://eox-a.github.io/EOxElements/?path=/docs/usage--docs#using-web-components-with-frameworks) and the [Jupyter notebook wrapper](https://eox-a.github.io/EOxElements/?path=/docs/about--docs#jupyter-wrapper).

## Quickstart

```sh
npm install @eox/map @eox/geosearch
```

Add this to an HTML page in your Vite app. Type `Vienna` and select **Vienna, Austria** to zoom the map to the result.

```html
<eox-geosearch for="#map" endpoint="/places.json"></eox-geosearch>
<eox-map id="map" style="display: block; height: 320px"></eox-map>

<script type="module">
  import "@eox/map";
  import "@eox/geosearch";

  document.querySelector("#map").layers = [
    { type: "Tile", source: { type: "OSM" } },
  ];
</script>
```

Save this fixed demo response as `public/places.json`:

```json
{
  "results": [
    {
      "formatted": "Vienna, Austria",
      "bounds": {
        "southwest": { "lat": 48.12, "lng": 16.18 },
        "northeast": { "lat": 48.32, "lng": 16.58 }
      }
    }
  ]
}
```

For live search, point `endpoint` to a backend that returns OpenCage-compatible results. The demo returns the same result for every query. Keep provider credentials on the backend.

## Configuration examples

- [Bound search to a geographic extent](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-geosearch--extent-limit) using `extent="minLon,minLat,maxLon,maxLat"`.
- [Use a compact search button](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-geosearch--button-mode). Set `tooltip` and `tooltip-direction` on the button to add a hint.
- [Change the input and results alignment](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-geosearch--custom-alignments).
- [Pass additional geocoding parameters](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-geosearch--additional-parameters) such as a result limit.

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/geosearch/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
