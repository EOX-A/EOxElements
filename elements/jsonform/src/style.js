export const style = `
  form.hide-errors .alert-danger,
  form.hide-errors .error-msg,
  form.hide-errors .invalid-feedback,
  form.hide-errors .text-danger,
  form.hide-errors div[style*="color: red"],
  form.hide-errors div[style*="color:red"] {
    display: none !important;
  }

  .minmax-range {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
  .minmax-range tc-range-slider {
    display: block;
    margin-block: 0.375rem;
    padding-inline: 0.5rem;
  }
  .minmax-values,
  .minmax-bounds {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.5rem;
    overflow-wrap: anywhere;
    font-variant-numeric: tabular-nums;
  }
  .minmax-values > :last-child,
  .minmax-bounds > :last-child {
    text-align: end;
  }
  .minmax-bounds {
    font-size: 0.875em;
  }
`;
