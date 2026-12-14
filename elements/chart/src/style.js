export const style = `
  :root, :host, eox-chart {
    display: block;
  }
  #vis, .chart-container {
    width: 100%;
    height: 100%;
  }
  .vega-embed canvas,
  .vega-embed svg {
    display: block;
  }
  .vega-embed > details {
    position: static;
  }
`;
