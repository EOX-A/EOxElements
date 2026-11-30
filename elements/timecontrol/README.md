# eox-timecontrol

Let users browse dates with navigation buttons, a calendar, a slider, or a timeline, with or without a map.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-timecontrol--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-timecontrol--no-map)

This element is a framework-agnostic web component. See Storybook for [React, Angular, Svelte, and Vue examples](https://eox-a.github.io/EOxElements/?path=/docs/usage--docs#using-web-components-with-frameworks) and the [Jupyter notebook wrapper](https://eox-a.github.io/EOxElements/?path=/docs/about--docs#jupyter-wrapper).

## Quickstart

```sh
npm install @eox/timecontrol
```

Add this to an HTML page in your Vite app. Use the arrows to step through two observation dates without a map.

```html
<eox-timecontrol>
  <eox-timecontrol-date navigation></eox-timecontrol-date>
</eox-timecontrol>

<script type="module">
  import "@eox/timecontrol";

  document.querySelector("eox-timecontrol").controlValues = [
    {
      id: "observations",
      name: "Observations",
      timeControlValues: [{ date: "2025-05-01" }, { date: "2025-05-02" }],
    },
  ];
</script>
```

To read dates from map layers instead, see the [map-linked date navigation example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-timecontrol--date-with-navigation).

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/timecontrol/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
