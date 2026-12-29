import type {
  App,
  AppOptions,
  McpUiAppCapabilities,
  McpUiDisplayMode,
  McpUiHostContext,
  McpUiMessageRequest,
  McpUiMessageResult,
  McpUiResourceCsp,
  McpUiResourceMeta,
  McpUiToolCancelledNotification,
  McpUiToolInputNotification,
  McpUiToolInputPartialNotification,
  McpUiToolResultNotification,
  McpUiUpdateModelContextRequest,
} from "@modelcontextprotocol/ext-apps";
import type { CallToolResult, Transport } from "@modelcontextprotocol/client";

export type ToolResultParams = McpUiToolResultNotification["params"];
export type ToolInputParams = McpUiToolInputNotification["params"];
export type ToolInputPartialParams =
  McpUiToolInputPartialNotification["params"];
export type ToolCancelledParams = McpUiToolCancelledNotification["params"];

export type ToolResultHandler<T = Record<string, unknown>> = (
  structuredContent: T | undefined,
  params: ToolResultParams,
) => void;

export type ToolInputHandler = (
  args: Record<string, unknown> | undefined,
  params: ToolInputParams,
) => void;

export type ToolInputPartialHandler = (
  args: Record<string, unknown> | undefined,
  params: ToolInputPartialParams,
) => void;

export type ToolCancelledHandler = (params: ToolCancelledParams) => void;

export type HostContextChangedHandler = (hostContext: McpUiHostContext) => void;

export interface McpAppBridgeOptions extends AppOptions {
  name?: string;
  version?: string;
  capabilities?: McpUiAppCapabilities;
  applyHostTheme?: boolean;
  transport?: Transport;
  app?: App;
  resizeTarget?: HTMLElement | null;
  onToolResult?: ToolResultHandler;
  onToolInput?: ToolInputHandler;
  onToolInputPartial?: ToolInputPartialHandler;
  onToolCancelled?: ToolCancelledHandler;
  onHostContextChanged?: HostContextChangedHandler;
  onTeardown?: App["onteardown"];
  singleton?: boolean;
}

export interface McpAppBridge {
  app: App;
  connect: (transport?: Transport) => Promise<McpAppBridge>;
  disconnect: () => Promise<void>;
  isConnected: () => boolean;
  onToolResult: (handler: ToolResultHandler) => () => void;
  onToolInput: (handler: ToolInputHandler) => () => void;
  onToolInputPartial: (handler: ToolInputPartialHandler) => () => void;
  onToolCancelled: (handler: ToolCancelledHandler) => () => void;
  onHostContextChanged: (handler: HostContextChangedHandler) => () => void;
  sendMessage: (
    message:
      | string
      | McpUiMessageRequest["params"]
      | McpUiMessageRequest["params"]["content"],
  ) => Promise<McpUiMessageResult>;
  callServerTool: (
    nameOrParams:
      | string
      | { name: string; arguments?: Record<string, unknown> },
    args?: Record<string, unknown>,
  ) => Promise<CallToolResult>;
  updateModelContext: (
    params: string | McpUiUpdateModelContextRequest["params"],
  ) => Promise<Record<string, unknown>>;
  sendSizeChanged: (size: { width?: number; height?: number }) => Promise<void>;
  openLink: (url: string) => Promise<{ isError?: boolean }>;
  requestDisplayMode: (
    mode: McpUiDisplayMode,
  ) => Promise<{ mode: McpUiDisplayMode }>;
  getHostContext: () => McpUiHostContext | undefined;
  getLastToolResult: () => ToolResultParams | undefined;
}

export interface EoxCspMetaOptions {
  origins?: string[];
  connectDomains?: string[];
  resourceDomains?: string[];
  frameDomains?: string[];
  baseUriDomains?: string[];
  includeBasemaps?: boolean;
  prefersBorder?: boolean;
  domain?: string;
}

export interface EoxCspMeta {
  ui: McpUiResourceMeta & {
    csp: McpUiResourceCsp & {
      connectDomains: string[];
      resourceDomains: string[];
    };
  };
}

export interface EoxMcpAppVitePlugin {
  name: string;
  enforce: "pre";
  transform: (code: string, id: string) => string | null;
}

export interface EoxCspFontsOptions {
  /**
   * Whether to allow `addCommonStylesheet()` to load the external Inter font
   * from `https://eox.at/fonts/inter/inter.css`. Defaults to `false` for strict-CSP MCP Apps.
   */
  externalFonts?: boolean;
  /**
   * Whether to allow `addCommonStylesheet()` to inject the inlined `data:font/woff2;base64,...`
   * Material Symbols Subset icon font. Defaults to `true` (set `false` only for `font-src 'none'`).
   */
  iconFont?: boolean;
}

export type EoxMcpAppMode = "empty" | "a2ui" | "map" | "chart" | "stacinfo";

export interface NormalizedStacPayload {
  data: Record<string, unknown> | string;
  header?: Array<string | Record<string, unknown>>;
  tags?: Array<string | Record<string, unknown>>;
  body?: Array<string | Record<string, unknown>>;
  featured?: Array<string | Record<string, unknown>>;
  footer?: Array<string | Record<string, unknown>>;
  allowHtml: boolean;
  useDefaultSections: boolean;
}

export type NormalizedMapCompareEnabled = "true" | "first" | "second";

export interface MapCompareSideInput {
  layers?: Record<string, unknown>[];
  tile_url?:
    | string
    | Record<string, unknown>
    | Array<string | Record<string, unknown>>;
  tileUrl?:
    | string
    | Record<string, unknown>
    | Array<string | Record<string, unknown>>;
  geojson?: string | Record<string, unknown>;
  geojsonTitle?: string;
  title?: string;
  label?: string;
  basemap?: boolean;
  layer_id?: string;
  layerId?: string;
  layer_title?: string;
}

export interface MapCompareInput {
  first?: Record<string, unknown>[] | MapCompareSideInput | string;
  second?: Record<string, unknown>[] | MapCompareSideInput | string;
  left?: Record<string, unknown>[] | MapCompareSideInput | string;
  right?: Record<string, unknown>[] | MapCompareSideInput | string;
  before?: Record<string, unknown>[] | MapCompareSideInput | string;
  after?: Record<string, unknown>[] | MapCompareSideInput | string;
  value?: number;
  enabled?: NormalizedMapCompareEnabled;
  leftLabel?: string;
  rightLabel?: string;
  firstLabel?: string;
  secondLabel?: string;
}

export interface NormalizedMapCompareSide {
  layers: Record<string, unknown>[];
  title?: string;
}

export interface NormalizedMapCompare {
  first: NormalizedMapCompareSide;
  second: NormalizedMapCompareSide;
  value: number;
  enabled: NormalizedMapCompareEnabled;
}

export interface NormalizedMapPayload {
  layers: Record<string, unknown>[];
  compare?: NormalizedMapCompare;
  center?: number[];
  zoom?: number;
  bbox?: number[];
  zoomExtent?: number[];
  projection?: string;
  controls?: Record<string, unknown>;
  config?: Record<string, unknown>;
  showLayerControl: boolean;
  hideLayerControl: boolean;
  layerControlProps: Record<string, unknown>;
  showStacInfo: boolean;
  stacInfo?: NormalizedStacPayload;
}

export interface NormalizedChartPayload {
  spec: Record<string, unknown> | string;
  dataValues?: Record<string, unknown> | string;
  opt?: Record<string, unknown>;
}
