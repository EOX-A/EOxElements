# eox-feedback

Collect feedback from users through a form or a floating feedback button.

- [API documentation](https://eox-a.github.io/EOxElements/?path=/docs/elements-eox-feedback--docs)
- [Interactive example](https://eox-a.github.io/EOxElements/?path=/story/elements-eox-feedback--primary)

## Quickstart

```sh
npm install @eox/feedback
```

Add this to an HTML page in your Vite app. The floating button opens the feedback form. To receive submissions, replace `/api/feedback` with an endpoint that accepts JSON `POST` requests.

```html
<eox-feedback-button endpoint="/api/feedback"></eox-feedback-button>

<script type="module">
  import "@eox/feedback";
</script>
```

## Project links

- [Changelog](https://github.com/EOX-A/EOxElements/blob/main/elements/feedback/CHANGELOG.md)
- [Repository](https://github.com/EOX-A/EOxElements)
- [Contributing](https://github.com/EOX-A/EOxElements/blob/main/CONTRIBUTING.md)
