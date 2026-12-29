// Install runtime sub-URL proxy rewriter first (before OpenLayers/zarrita/geotiff capture fetch/XHR)
import "./proxy-fetch.js";
// Import @eox/elements-mcp-app next so Zod v4 jitless mode is active before @eox/elements-a2ui loads
import "@eox/elements-mcp-app";
import "@eox/map";
import "@eox/map/src/plugins/advancedLayersAndSources";
import "@eox/layercontrol";
import "color-legend-element";
import "@eox/layout";
import "@eox/drawtools";
import "@eox/chart";
import "@eox/stacinfo";
import "@eox/elements-a2ui";
