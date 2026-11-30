# eox-stacinfo

Display selected metadata fields from a SpatioTemporal Asset Catalog (STAC) resource.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-stacinfo--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-stacinfo--primary)

This element is a framework-agnostic web component. See Storybook for [React, Angular, Svelte, and Vue examples](https://eox-a.github.io/EOxElements/?path=/docs/usage--docs#using-web-components-with-frameworks) and the [Jupyter notebook wrapper](https://eox-a.github.io/EOxElements/?path=/docs/about--docs#jupyter-wrapper).

## Quickstart

```sh
npm install @eox/stacinfo
```

Add this to an HTML page in your Vite app to show a catalog title and description.

```html
<eox-stacinfo for="/catalog.json"></eox-stacinfo>

<script type="module">
  import "@eox/stacinfo";

  const info = document.querySelector("eox-stacinfo");
  info.header = ["title"];
  info.featured = ["description"];
</script>
```

Save this example catalog as `public/catalog.json`, or set `for` to the URL of a STAC resource your app can fetch:

```json
{
  "stac_version": "1.0.0",
  "type": "Catalog",
  "id": "coastal-observations",
  "title": "Coastal observations",
  "description": "Example catalog for coastal imagery.",
  "links": []
}
```

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/stacinfo/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
