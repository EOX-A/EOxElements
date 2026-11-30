# eox-jsonform

Build forms from JSON Schema and read the form data as JSON.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-jsonform--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-jsonform--primary)

This element is a framework-agnostic web component. See Storybook for [React, Angular, Svelte, and Vue examples](https://eox-a.github.io/EOxElements/?path=/docs/usage--docs#using-web-components-with-frameworks) and the [Jupyter notebook wrapper](https://eox-a.github.io/EOxElements/?path=/docs/about--docs#jupyter-wrapper).

## Quickstart

```sh
npm install @eox/jsonform
```

Add this to an HTML page in your Vite app. Edit the **Name** field to see the updated form data in the browser console.

```html
<eox-jsonform></eox-jsonform>

<script type="module">
  import "@eox/jsonform";

  const form = document.querySelector("eox-jsonform");
  form.schema = {
    type: "object",
    title: "Profile",
    properties: { name: { type: "string", title: "Name" } },
  };
  form.addEventListener("change", (event) => console.log(event.detail));
</script>
```

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/jsonform/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
