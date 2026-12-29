// Global import of eox-elements in .storybook/preview.js!
import { html } from "lit";
import {
  OnlyDateStory,
  EditableDateStory,
  DateWithNavigationStory,
  DateWithoutWrapStory,
  DatePickerPopupStory,
  DatePickerStandaloneStory,
  TimelineStory,
  TimecontrolWithCompareMapsStory,
  ExternalMapRenderingStory,
  TimelapseProjectionStory,
  TimelapseBatchesStory,
  DateFilterStory,
  ExpertStory,
  SliderStory,
  SliderWithMapStory,
  UpdateViewStory,
  DatePickerPopupItemsStory,
  NoMapStory,
  DateWithInitDateStory,
  DateInUTCStory,
  TimelineSelectionDurationStory,
  TimelineSelectionResizableStory,
  TimelineWithClusteringStory,
} from "./index";

export default {
  title: "Elements/eox-timecontrol",
  tags: ["autodocs"],
  component: "eox-timecontrol",
  render: /** @param {Object.<string, unknown>} args **/ (args) => html`
    <eox-timecontrol
      .for=${args.for}
      .layerIdKey=${args.layerIdKey}
      .titleKey=${args.titleKey}
      .externalMapRendering=${args.externalMapRendering}
    ></eox-timecontrol>
  `,
};

/**
 * Basic timecontrol rendered using only the date display component
 *
 * This renders a timecontrol element with just the `<eox-timecontrol-date>` component, which displays
 * the currently selected date(s) from the associated map layers. The date is automatically extracted
 * from layers that have `timeControlValues` and `timeControlProperty` properties.
 *
 * The component links to an `<eox-map>` instance using the `for` attribute, which can be either a
 * selector string (e.g., `"eox-map#primary"`) or a direct reference to the map element.
 */
export const OnlyDate = OnlyDateStory;

/**
 * Editable date field with map navigation and a popup picker
 *
 * Set `editable` to enter dates using the assigned `format`. Press Enter or leave the field
 * to apply valid edits; invalid input restores the previous date without firing a change.
 * The picker enables editing automatically, and time is shown only when included in `format`.
 */
export const EditableDate = EditableDateStory;

/**
 * Date display component with init date
 *
 * This example shows the `<eox-timecontrol-date>` component with the `initDate` property added,
 * which sets the initial date range. Also, it uses the date `format` of `D. MMMM YYYY`.
 */
export const DateWithInitDate = DateWithInitDateStory;

/**
 * Date display component with navigation buttons for stepping through available dates
 *
 * This example shows the `<eox-timecontrol-date>` component with the `navigation` property enabled,
 * which adds previous/next buttons to step through available dates. Clicking these buttons will
 * automatically update the selected date range and apply it to the map layers.
 */
export const DateWithNavigation = DateWithNavigationStory;

/**
 * Date navigation that stops at the first and last available dates
 *
 * This example sets `dateWrap` to `false` on `<eox-timecontrol-date>` to disable
 * previous/next buttons at the date boundaries. The `initDate` value `"first"`
 * selects the first available date on initialization.
 */
export const DateWithoutWrap = DateWithoutWrapStory;

/**
 * Calendar date picker displayed in popup mode, triggered by clicking the date input field
 *
 * This example demonstrates the `<eox-timecontrol-picker>` component with `popup` enabled.
 * The calendar appears as a popup overlay when clicking on the date input field (provided by
 * `<eox-timecontrol-date>`). The picker supports both single date and range selection modes.
 */
export const DatePickerPopup = DatePickerPopupStory;

/**
 * Calendar date picker displayed in popup mode with configurable items popup card
 *
 * This example demonstrates the `<eox-timecontrol-picker>` component with `showItems` enabled.
 * The calendar appears as a popup overlay when clicking on the date input field (provided by
 * `<eox-timecontrol-date>`). Hovering over a date with available data displays a popup card.
 *
 * Card content is configurable using:
 * - `itemTitleKey` / `item-title-key`: Selects which property on the timeline item to display on the primary line.
 *   - Available item properties include:
 *     - `layerName`: The layer title/name (from `layer.properties[titleKey]`).
 *     - `group`: The layer ID (from `layer.properties[layerIdKey]`).
 *     - `itemId`: The item identifier (from `timeControlValues[i].id` or generated UUID).
 *     - `originalDate`: The raw date string from `timeControlValues[i].date`.
 *     - Any custom properties defined on `timeControlValues` objects (e.g., `cloudCoverage`).
 *   - Defaults to `undefined` (which falls back to the layer title `layerName`).
 * - `showTime` / `show-time`: Controls whether time is shown in the card metadata (defaults to `true`; time is automatically omitted for date-only items).
 * - `timeFormat` / `time-format`: Dayjs format string for displaying item time (defaults to `"HH:mm"`).
 * - `propertyTransform`: Optional function to customize or transform item rendering (receives `{ title, subtitle, time, dotColor, layerName, group, itemId, originalDate, ...customItemProps }` and returns transformed object or custom HTML string).
 *
 * ```html
 * <eox-timecontrol for="eox-map#my-map">
 *   <eox-timecontrol-date navigation></eox-timecontrol-date>
 *   <eox-timecontrol-picker
 *     popup
 *     show-dots
 *     show-items
 *     item-title-key="layerName"
 *     show-time
 *   ></eox-timecontrol-picker>
 * </eox-timecontrol>
 * ```
 */
export const DatePickerPopupItems = DatePickerPopupItemsStory;

/**
 * Date is displayed in UTC format when the showUTC property / show-utc attribute is true
 *
 * This example demonstrates the `<eox-timecontrol-date>` component with `showUTC` enabled.
 * The date is displayed in the UTC format and not the local timezone format.
 */
export const DateInUTC = DateInUTCStory;

/**
 * Calendar date picker displayed inline (not in popup mode)
 *
 * This example shows the `<eox-timecontrol-picker>` component without the `popup` attribute,
 * displaying the calendar inline within the component. Useful for always-visible date selection
 * interfaces.
 */
export const DatePickerStandalone = DatePickerStandaloneStory;

/**
 * Two independently resizable, map-free sliders covering 2018–2026 and 1900–2026.
 * Use these examples for partial endpoint years and long time series in narrow
 * dashboards. First and last years remain visible, with intermediate labels
 * shown when they fit. Minor ticks stay at least 12 pixels apart.
 * Every date remains selectable. Resize either
 * parent panel to reveal more years.
 */
export const Slider = SliderStory;

/**
 * Range slider for selecting date ranges with visual indicators for years and months
 *
 * This example demonstrates the `<eox-timecontrol-slider>` component, which provides a visual
 * range slider for selecting start and end dates. The slider displays tick marks for years and
 * months, and tooltips show the formatted dates when hovering over or dragging the handles.
 * The slider automatically extracts available dates from timeline items and allows users to
 * select a date range by dragging the handles. The selected range is immediately applied to
 * the map layers.
 */
export const SliderWithMap = SliderWithMapStory;

/**
 * Wind and NO₂ on separate comparison maps, controlled by date navigation and a calendar.
 * Use `for="eox-map-compare#timecontrol-compare"` to collect both maps' layers.
 * For separate maps linked with `sync`, set `.for` to an array of map selectors
 * or element references. Layer identifiers may be reused across maps; each source
 * is updated independently.
 */
export const TimecontrolWithCompareMaps = TimecontrolWithCompareMapsStory;

/**
 * Timeline visualization using vis-timeline with date picker and calendar integration
 *
 * This example shows the full power of the timecontrol component with the `<eox-timecontrol-timeline>`
 * component. The timeline displays timeline items as milestones grouped by layer, allowing users
 * to visualize time-based data across multiple layers.
 *
 * Features demonstrated:
 * - Timeline visualization with groups and items
 * - Date picker with dots indicating available data (`showDots` attribute)
 * - Date display with navigation buttons
 * - Range selection via custom time markers on the timeline
 * - Click events on timeline items to select specific dates
 *
 * The timeline automatically syncs with the date picker and other components, providing a
 * comprehensive time navigation interface.
 */
export const Timeline = TimelineStory;

/**
 * Timeline visualization using vis-timeline with clustering configuration
 *
 * This example shows the `<eox-timecontrol-timeline>` component with `clustering` enabled,
 * which groups timeline items into clusters for better visualization of large datasets.
 *
 * Features demonstrated:
 * - Timeline visualization with clustering enabled
 * - Items are automatically grouped into clusters when there are many items
 */
export const TimelineWithClustering = TimelineWithClusteringStory;

/**
 * Timeline visualization with custom selection duration
 *
 * This example demonstrates the `selectionDuration` property, which allows defining the
 * default selection duration (if no item is clicked).
 * It strictly supports native dayjs duration formats (e.g., `{ months: 1 }`, `"P1M"`, or `100` for milliseconds).
 */
export const TimelineSelectionDuration = TimelineSelectionDurationStory;

/**
 * Timeline visualization with non-resizable selection
 *
 * This example demonstrates the `selectionResizable` property. If enabled, the selected
 * range can be modified by the user. If false (as shown here), then the user can **not**
 * modify the range.
 */
export const TimelineSelectionResizable = TimelineSelectionResizableStory;

/**
 * External map rendering mode for timelapse export with custom map rendering logic
 *
 * This example demonstrates the `externalMapRendering` feature, which allows custom handling
 * of map layer updates for timelapse export. When enabled, the timecontrol dispatches an
 * `export` event with detailed information about selected items, allowing external code to
 * handle the map rendering and snapshot generation.
 *
 * This is useful when you need custom control over how map layers are rendered for each
 * time step, or when using map rendering services that require special handling.
 */
export const ExternalMapRendering = ExternalMapRenderingStory;

/**
 * Timelapse export using the linked map's projection
 *
 * This example shows how the `<eox-timecontrol-timelapse>` component preserves the
 * `EPSG:3035` projection of the linked `<eox-map>` when exporting wind data over Germany.
 * Each frame inherits the map's center and zoom.
 *
 * With `externalMapRendering` enabled, the `export` handler sets the wind layer's WMS
 * `TIME` parameter for each date and passes the frames to `detail.generate({ mapLayers })`.
 * Pan or zoom before clicking **Timelapse** to compare the wind patterns on 5 December 2022
 * and 10 April 2023 while keeping the same area in view.
 */
export const TimelapseProjection = TimelapseProjectionStory;

/**
 * Timelapse export with batched map loading
 *
 * This example uses `<eox-timecontrol-timelapse map-batch-size="2"></eox-timecontrol-timelapse>`
 * to load five monthly wind maps in batches of two. Each batch finishes before
 * the next one starts. Omit `map-batch-size` to load all maps at once.
 */
export const TimelapseBatches = TimelapseBatchesStory;

/**
 * Date filtering using eox-itemfilter for filtering timeline items by metadata properties
 *
 * This example shows how to use the `<eox-itemfilter>` component in conjunction with timecontrol
 * to filter timeline items based on metadata properties (e.g., cloud coverage). The filter
 * component allows users to set filter criteria, and the timeline automatically updates to
 * show only matching items.
 *
 * The calendar picker also respects the filter, showing dots only for dates that have data
 * matching the current filter criteria. Filtered-out dates are displayed with reduced opacity.
 */
export const DateFilter = DateFilterStory;

/**
 * Update view event story
 *
 * This example demonstrates the `update:view` event, which is dispatched when the view range of the timeline changes.
 * The event is dispatched with the start and end dates of the view range.
 */
export const UpdateView = UpdateViewStory;

/**
 * No map story
 *
 * This example demonstrates the timecontrol component without a map. The component can be used
 * standalone by providing `controlValues` directly instead of linking to a map via the `for` attribute.
 * This is useful when you want to use timecontrol for date selection without map integration.
 */
export const NoMap = NoMapStory;

/**
 * Expert example showcasing all timecontrol features together
 *
 * This comprehensive example demonstrates all available timecontrol components and features:
 * - Date display with navigation
 * - Calendar picker in popup mode with dots
 * - Range slider for date selection
 * - Timeline visualization
 * - Timelapse export functionality
 * - Date filtering
 *
 * This example serves as a reference for building complex time navigation interfaces with
 * multiple interaction methods and visualization options.
 */
export const Expert = ExpertStory;
