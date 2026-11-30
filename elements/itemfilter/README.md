# eox-itemfilter

Search and filter a collection of items, using either local data or a backend.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-itemfilter--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-itemfilter--primary)

This element is a framework-agnostic web component. See Storybook for [React, Angular, Svelte, and Vue examples](https://eox-a.github.io/EOxElements/?path=/docs/usage--docs#using-web-components-with-frameworks) and the [Jupyter notebook wrapper](https://eox-a.github.io/EOxElements/?path=/docs/about--docs#jupyter-wrapper).

## Quickstart

```sh
npm install @eox/itemfilter
```

Add this to an HTML page in your Vite app. Type `river` in the search field to narrow the list to **River levels**.

```html
<eox-itemfilter></eox-itemfilter>

<script type="module">
  import "@eox/itemfilter";

  const filter = document.querySelector("eox-itemfilter");
  filter.items = [{ title: "River levels" }, { title: "Snow depth" }];
  filter.filterProperties = [
    { keys: ["title"], type: "text", title: "Search", expanded: true },
  ];
</script>
```

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/itemfilter/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
