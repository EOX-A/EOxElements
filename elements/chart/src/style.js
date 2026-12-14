export const style = `
  :root, :host, eox-chart {
    display: block;
  }
  #vis, .chart-container {
    width: 100%;
    height: 100%;
  }
  .vega-embed > canvas,
  .vega-embed > svg,
  .vega-embed > .chart-wrapper > canvas,
  .vega-embed > .chart-wrapper > svg {
    display: block;
  }
  .vega-embed > details {
    position: static;
  }
`;
