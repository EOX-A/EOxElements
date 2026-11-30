# eox-tour

Guide users through your interface with popovers that highlight elements on the page.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-tour--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-tour--primary)

## Quickstart

```sh
npm install @eox/tour
```

Add this to an HTML page in your Vite app. Click **Start tour** to highlight the settings section and show its popover.

```html
<button id="start-tour" type="button">Start tour</button>
<section id="settings">Account settings</section>
<eox-tour id="account-tour" prevent-auto-start></eox-tour>

<script type="module">
  import "@eox/tour";

  const tour = document.querySelector("#account-tour");
  tour.config = {
    steps: [
      {
        element: "#settings",
        popover: {
          title: "Account settings",
          description: "Manage your account preferences here.",
        },
      },
    ],
  };

  document.querySelector("#start-tour").addEventListener("click", () => {
    tour.start();
  });
</script>
```

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/tour/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
