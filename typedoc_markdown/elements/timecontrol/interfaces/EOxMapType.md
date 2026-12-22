[**@eox/elements**](../../../README.md)

***

[@eox/elements](../../../modules.md) / [elements/timecontrol](../README.md) / EOxMapType

# Interface: EOxMapType

Defined in: [elements/map/src/main.js:156](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L156)

The `eox-map` element is a powerful wrapper around [OpenLayers](https://openlayers.org/) that provides a declarative, highly configurable map element for web applications. It supports a wide range of layer types, sources, controls, and advanced features, making it suitable for interactive mapping, data visualization, and geospatial analysis.

## Basic usage:

```
import "@eox/map"

<eox-map [...]></eox-map>
```

Some basic layers, sources and formats are included in the default bundle, for advanced usage it is
required to import the `advancedLayersAndSources` plugin.

Included in the base bundle:
- Formats: `GeoJSON`, `MVT`
- Layers: `Group`, `Image`, `Tile`, `Vector`, `VectorTile`
- Sources: `ImageWMS`, `OSM`, `Tile`, `TileWMS`, `Vector`, `VectorTile`, `WMTS`, `XYZ`

In order to use the rest of the layers and sources provided by OpenLayers, import the plugin as well:

```
import "@eox/map/src/plugins/advancedLayersAndSources"
import "@eox/map"

<eox-map [...]></eox-map>
```
Included in the advanced plugin bundle:
- Layers:
  - All OpenLayers layer types
  - [`STAC`](https://github.com/m-mohr/ol-stac)
- Sources:
  - All OpenLayers source types
  - [`WMTSCapabilities`](https://github.com/EOX-A/EOxElements/tree/main/elements/map/src/custom/sources/WMTSCapabilities.ts)
- Reprojection through [proj4](https://github.com/proj4js/proj4js)

For usage and story examples, see the Storybook stories in `/elements/map/stories`.

## Features

- **Layer Support:** Easily add and configure layers such as Tile, Vector, VectorTile, Image, Group, and advanced types like STAC, GeoTIFF, MapboxStyle, and FlatGeoBuf. Layers are passed via the `layers` property as an array of configuration objects.
- **Source Formats:** Supports GeoJSON, MVT, OSM, TileWMS, WMTS, XYZ, ImageWMS, and more. Advanced sources (e.g., WMTSCapabilities) are available via plugin import.
- **Controls:** Add built-in or custom controls (Zoom, Geolocation, LoadingIndicator, etc.) using the `controls` property. Controls can be configured with `position`, `target`, and `orientation` for flexible UI layouts. Developers can also inject custom HTML tools via Shadow DOM `<slot>`s mapped to specific regions.
- **Responsive Design:** The map emits a `resize` event providing current dimensions and a mobile breakpoint flag (`isSmall`), allowing dynamic adjustment of control layouts and map properties.
- **Interactions:** Enable feature selection, hover, click, cluster-explode, and highlight interactions. Interactions are configured per layer and can trigger custom events.
- **Tooltips:** Built-in tooltip support via `<eox-map-tooltip></eox-map-tooltip>`, with options for property transformation, custom tooltips, and pixel/band value display for raster layers.
- **Layer Groups:** Organize layers into groups for complex compositions and hierarchical management.
- **Animations:** Animate view changes (zoom, center, extent) using the `animationOptions` property.
- **Projection & Transformation:** Change map projection, register custom projections, and transform coordinates/extents using helper methods.
- **Sync & Compare:** Synchronize multiple maps using the `sync` property, and compare maps side-by-side with `<eox-map-compare>`.
- **Config Object:** Pass a configuration object for advanced map setup and dynamic updates.
- **Scroll Prevention:** Prevent scroll/drag interactions for embedded maps using the `preventScroll` property.
- **Globe View:** Interactive 3D globe by importing `@eox/map/src/plugins/globe` (or `dist/eox-map-globe.js`) and using the `"globe"` projection property. Configure via the `globeConfig` object.

## Events

- `clusterSelect`: Fired when a cluster is selected.
- `loadend`: Fired when the map has finished loading.
- `mapmounted`: Fired when the map is successfully mounted.
- `select`: Fired when a feature is selected.
- `layerschanged`: Fired when the layers have been changed.

## Methods

- `registerProjection`, `registerProjectionFromCode`: Register custom or EPSG projections.
- `getLayerById`, `getFlatLayersArray`: Retrieve layers by ID or as a flat array.
- `addOrUpdateLayer`, `removeInteraction`, `removeSelect`, `removeControl`: Manage layers and interactions programmatically.
- `parseFeature`: Parses a feature from the input data.
- `parseTextToFeature`: Parses text into a feature.

Usage: `document.querySelector("eox-map").registerProjection([...]);`

## Additional Helper Methods

- `buffer`: Applies a buffer around an extent
- `transform`, `transformExtent`: Transform coordinates and extents between projections.

Usage: `import { buffer, transform, transformExtent } from "@eox/map";`

## Element

eox-map

## Fires

clusterSelect - A cluster is selected

## Fires

loadend - The map has finished loading

## Fires

mapmounted - The map has been successfully mounted

## Fires

resize - Fired when the map container is resized

## Fires

select - A feature is selected

## Fires

layerschanged - The layers have been changed

## Fires

eox:activity - Fires on genuine user interactions, wrapping the original event for analytics tracking (excludes mouse/pointer movements).

## Cssproperty

--map-controls-bg - Background color for controls.

## Cssproperty

--map-controls-color - Text/icon color for controls.

## Cssproperty

--map-controls-bg-surface - Background color for surface-level control containers.

## Cssproperty

--map-controls-color-surface - Text color for surface-level control containers.

## Cssproperty

--map-controls-backdrop-filter - Backdrop filter for supported control elements (e.g., blur).

## Cssproperty

--map-controls-box-shadow - Box shadow for control buttons and containers.

## Cssproperty

--map-control-size - Dimensions of dynamic controls like the loading-indicator.

## Extends

- `LitElement`

## attributes

### attributeChangedCallback()

> **attributeChangedCallback**(`name`, `_old`, `value`): `void`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:597

Synchronizes property values when attributes change.

Specifically, when an attribute is set, the corresponding property is set.
You should rarely need to implement this callback. If this method is
overridden, `super.attributeChangedCallback(name, _old, value)` must be
called.

See [responding to attribute changes](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#responding_to_attribute_changes)
on MDN for more information about the `attributeChangedCallback`.

#### Parameters

##### name

`string`

##### \_old

`string`

##### value

`string`

#### Returns

`void`

#### Inherited from

`LitElement.attributeChangedCallback`

## controllers

### addController()

> **addController**(`controller`): `void`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:542

Registers a `ReactiveController` to participate in the element's reactive
update cycle. The element automatically calls into any registered
controllers during its lifecycle callbacks.

If the element is connected when `addController()` is called, the
controller's `hostConnected()` callback will be immediately called.

#### Parameters

##### controller

`ReactiveController`

#### Returns

`void`

#### Inherited from

`LitElement.addController`

***

### removeController()

> **removeController**(`controller`): `void`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:547

Removes a `ReactiveController` from the element.

#### Parameters

##### controller

`ReactiveController`

#### Returns

`void`

#### Inherited from

`LitElement.removeController`

## lifecycle

### connectedCallback()

> **connectedCallback**(): `void`

Defined in: [elements/map/src/main.js:712](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L712)

Invoked when the component is added to the document's DOM.

In `connectedCallback()` you should setup tasks that should only occur when
the element is connected to the document. The most common of these is
adding event listeners to nodes external to the element, like a keydown
event handler added to the window.

```ts
connectedCallback() {
  super.connectedCallback();
  addEventListener('keydown', this._handleKeydown);
}
```

Typically, anything done in `connectedCallback()` should be undone when the
element is disconnected, in `disconnectedCallback()`.

#### Returns

`void`

#### Overrides

`LitElement.connectedCallback`

## Other

### accessKey

> **accessKey**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13688

The **`HTMLElement.accessKey`** property sets the keystroke which a user can press to jump to a given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKey)

#### Inherited from

`LitElement.accessKey`

***

### accessKeyLabel

> `readonly` **accessKeyLabel**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13694

The **`HTMLElement.accessKeyLabel`** read-only property returns a string containing the element's browser-assigned access key (if any); otherwise it returns an empty string.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKeyLabel)

#### Inherited from

`LitElement.accessKeyLabel`

***

### ariaActiveDescendantElement

> **ariaActiveDescendantElement**: `Element`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2607

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaActiveDescendantElement)

#### Inherited from

`LitElement.ariaActiveDescendantElement`

***

### ariaAtomic

> **ariaAtomic**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2609

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAtomic)

#### Inherited from

`LitElement.ariaAtomic`

***

### ariaAutoComplete

> **ariaAutoComplete**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2611

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAutoComplete)

#### Inherited from

`LitElement.ariaAutoComplete`

***

### ariaBrailleLabel

> **ariaBrailleLabel**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2613

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleLabel)

#### Inherited from

`LitElement.ariaBrailleLabel`

***

### ariaBrailleRoleDescription

> **ariaBrailleRoleDescription**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2615

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleRoleDescription)

#### Inherited from

`LitElement.ariaBrailleRoleDescription`

***

### ariaBusy

> **ariaBusy**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2617

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBusy)

#### Inherited from

`LitElement.ariaBusy`

***

### ariaChecked

> **ariaChecked**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2619

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaChecked)

#### Inherited from

`LitElement.ariaChecked`

***

### ariaColCount

> **ariaColCount**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2621

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColCount)

#### Inherited from

`LitElement.ariaColCount`

***

### ariaColIndex

> **ariaColIndex**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2623

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndex)

#### Inherited from

`LitElement.ariaColIndex`

***

### ariaColIndexText

> **ariaColIndexText**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2625

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndexText)

#### Inherited from

`LitElement.ariaColIndexText`

***

### ariaColSpan

> **ariaColSpan**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2627

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColSpan)

#### Inherited from

`LitElement.ariaColSpan`

***

### ariaControlsElements

> **ariaControlsElements**: readonly `Element`[]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2629

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaControlsElements)

#### Inherited from

`LitElement.ariaControlsElements`

***

### ariaCurrent

> **ariaCurrent**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2631

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaCurrent)

#### Inherited from

`LitElement.ariaCurrent`

***

### ariaDescribedByElements

> **ariaDescribedByElements**: readonly `Element`[]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2633

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDescribedByElements)

#### Inherited from

`LitElement.ariaDescribedByElements`

***

### ariaDescription

> **ariaDescription**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2635

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDescription)

#### Inherited from

`LitElement.ariaDescription`

***

### ariaDetailsElements

> **ariaDetailsElements**: readonly `Element`[]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2637

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDetailsElements)

#### Inherited from

`LitElement.ariaDetailsElements`

***

### ariaDisabled

> **ariaDisabled**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2639

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDisabled)

#### Inherited from

`LitElement.ariaDisabled`

***

### ariaErrorMessageElements

> **ariaErrorMessageElements**: readonly `Element`[]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2641

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaErrorMessageElements)

#### Inherited from

`LitElement.ariaErrorMessageElements`

***

### ariaExpanded

> **ariaExpanded**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2643

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaExpanded)

#### Inherited from

`LitElement.ariaExpanded`

***

### ariaFlowToElements

> **ariaFlowToElements**: readonly `Element`[]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2645

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaFlowToElements)

#### Inherited from

`LitElement.ariaFlowToElements`

***

### ariaHasPopup

> **ariaHasPopup**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2647

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHasPopup)

#### Inherited from

`LitElement.ariaHasPopup`

***

### ariaHidden

> **ariaHidden**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2649

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHidden)

#### Inherited from

`LitElement.ariaHidden`

***

### ariaInvalid

> **ariaInvalid**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2651

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaInvalid)

#### Inherited from

`LitElement.ariaInvalid`

***

### ariaKeyShortcuts

> **ariaKeyShortcuts**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2653

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaKeyShortcuts)

#### Inherited from

`LitElement.ariaKeyShortcuts`

***

### ariaLabel

> **ariaLabel**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2655

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLabel)

#### Inherited from

`LitElement.ariaLabel`

***

### ariaLabelledByElements

> **ariaLabelledByElements**: readonly `Element`[]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2657

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLabelledByElements)

#### Inherited from

`LitElement.ariaLabelledByElements`

***

### ariaLevel

> **ariaLevel**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2659

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLevel)

#### Inherited from

`LitElement.ariaLevel`

***

### ariaLive

> **ariaLive**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2661

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLive)

#### Inherited from

`LitElement.ariaLive`

***

### ariaModal

> **ariaModal**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2663

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaModal)

#### Inherited from

`LitElement.ariaModal`

***

### ariaMultiLine

> **ariaMultiLine**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2665

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiLine)

#### Inherited from

`LitElement.ariaMultiLine`

***

### ariaMultiSelectable

> **ariaMultiSelectable**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2667

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiSelectable)

#### Inherited from

`LitElement.ariaMultiSelectable`

***

### ariaOrientation

> **ariaOrientation**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2669

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaOrientation)

#### Inherited from

`LitElement.ariaOrientation`

***

### ariaOwnsElements

> **ariaOwnsElements**: readonly `Element`[]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2671

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaOwnsElements)

#### Inherited from

`LitElement.ariaOwnsElements`

***

### ariaPlaceholder

> **ariaPlaceholder**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2673

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPlaceholder)

#### Inherited from

`LitElement.ariaPlaceholder`

***

### ariaPosInSet

> **ariaPosInSet**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2675

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPosInSet)

#### Inherited from

`LitElement.ariaPosInSet`

***

### ariaPressed

> **ariaPressed**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2677

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPressed)

#### Inherited from

`LitElement.ariaPressed`

***

### ariaReadOnly

> **ariaReadOnly**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2679

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaReadOnly)

#### Inherited from

`LitElement.ariaReadOnly`

***

### ariaRelevant

> **ariaRelevant**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2681

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRelevant)

#### Inherited from

`LitElement.ariaRelevant`

***

### ariaRequired

> **ariaRequired**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2683

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRequired)

#### Inherited from

`LitElement.ariaRequired`

***

### ariaRoleDescription

> **ariaRoleDescription**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2685

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRoleDescription)

#### Inherited from

`LitElement.ariaRoleDescription`

***

### ariaRowCount

> **ariaRowCount**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2687

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowCount)

#### Inherited from

`LitElement.ariaRowCount`

***

### ariaRowIndex

> **ariaRowIndex**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2689

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndex)

#### Inherited from

`LitElement.ariaRowIndex`

***

### ariaRowIndexText

> **ariaRowIndexText**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2691

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndexText)

#### Inherited from

`LitElement.ariaRowIndexText`

***

### ariaRowSpan

> **ariaRowSpan**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2693

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowSpan)

#### Inherited from

`LitElement.ariaRowSpan`

***

### ariaSelected

> **ariaSelected**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2695

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSelected)

#### Inherited from

`LitElement.ariaSelected`

***

### ariaSetSize

> **ariaSetSize**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2697

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSetSize)

#### Inherited from

`LitElement.ariaSetSize`

***

### ariaSort

> **ariaSort**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2699

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSort)

#### Inherited from

`LitElement.ariaSort`

***

### ariaValueMax

> **ariaValueMax**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2701

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMax)

#### Inherited from

`LitElement.ariaValueMax`

***

### ariaValueMin

> **ariaValueMin**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2703

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMin)

#### Inherited from

`LitElement.ariaValueMin`

***

### ariaValueNow

> **ariaValueNow**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2705

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueNow)

#### Inherited from

`LitElement.ariaValueNow`

***

### ariaValueText

> **ariaValueText**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2707

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueText)

#### Inherited from

`LitElement.ariaValueText`

***

### assignedSlot

> `readonly` **assignedSlot**: `HTMLSlotElement`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:30826

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/assignedSlot)

#### Inherited from

`LitElement.assignedSlot`

***

### ATTRIBUTE\_NODE

> `readonly` **ATTRIBUTE\_NODE**: `2`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21835

#### Inherited from

`LitElement.ATTRIBUTE_NODE`

***

### attributes

> `readonly` **attributes**: `NamedNodeMap`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10707

The **`Element.attributes`** property returns a live collection of all attribute nodes registered to the specified node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/attributes)

#### Inherited from

`LitElement.attributes`

***

### attributeStyleMap

> `readonly` **attributeStyleMap**: `StylePropertyMap`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11117

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/attributeStyleMap)

#### Inherited from

`LitElement.attributeStyleMap`

***

### autocapitalize

> **autocapitalize**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13700

The **`autocapitalize`** property of the HTMLElement interface represents the element's capitalization behavior for user input.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autocapitalize)

#### Inherited from

`LitElement.autocapitalize`

***

### autocorrect

> **autocorrect**: `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13706

The **`autocorrect`** property of the HTMLElement interface controls whether or not autocorrection of editable text is enabled for spelling and/or punctuation errors.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autocorrect)

#### Inherited from

`LitElement.autocorrect`

***

### autofocus

> **autofocus**: `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:16065

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autofocus)

#### Inherited from

`LitElement.autofocus`

***

### baseURI

> `readonly` **baseURI**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21664

The read-only **`baseURI`** property of the Node interface returns the absolute base URL of the document containing the node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/baseURI)

#### Inherited from

`LitElement.baseURI`

***

### CDATA\_SECTION\_NODE

> `readonly` **CDATA\_SECTION\_NODE**: `4`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21839

node is a CDATASection node.

#### Inherited from

`LitElement.CDATA_SECTION_NODE`

***

### childElementCount

> `readonly` **childElementCount**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22668

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/childElementCount)

#### Inherited from

`LitElement.childElementCount`

***

### childNodes

> `readonly` **childNodes**: `NodeListOf`\<`ChildNode`\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21670

The read-only **`childNodes`** property of the Node interface returns a live the first child node is assigned index `0`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/childNodes)

#### Inherited from

`LitElement.childNodes`

***

### children

> `readonly` **children**: `HTMLCollection`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22674

Returns the child elements.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/children)

#### Inherited from

`LitElement.children`

***

### className

> **className**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10720

The **`className`** property of the of the specified element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/className)

#### Inherited from

`LitElement.className`

***

### clientHeight

> `readonly` **clientHeight**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10726

The **`clientHeight`** read-only property of the Element interface is zero for elements with no CSS or inline layout boxes; otherwise, it's the inner height of an element in pixels.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientHeight)

#### Inherited from

`LitElement.clientHeight`

***

### clientLeft

> `readonly` **clientLeft**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10732

The **`clientLeft`** read-only property of the Element interface returns the width of the left border of an element in pixels.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientLeft)

#### Inherited from

`LitElement.clientLeft`

***

### clientTop

> `readonly` **clientTop**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10738

The **`clientTop`** read-only property of the Element interface returns the width of the top border of an element in pixels.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientTop)

#### Inherited from

`LitElement.clientTop`

***

### clientWidth

> `readonly` **clientWidth**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10744

The **`clientWidth`** read-only property of the Element interface is zero for inline elements and elements with no CSS; otherwise, it's the inner width of an element in pixels.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientWidth)

#### Inherited from

`LitElement.clientWidth`

***

### COMMENT\_NODE

> `readonly` **COMMENT\_NODE**: `8`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21845

node is a Comment node.

#### Inherited from

`LitElement.COMMENT_NODE`

***

### contentEditable

> **contentEditable**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11125

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/contentEditable)

#### Inherited from

`LitElement.contentEditable`

***

### currentCSSZoom

> `readonly` **currentCSSZoom**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10750

The **`currentCSSZoom`** read-only property of the Element interface provides the 'effective' CSS `zoom` of an element, taking into account the zoom applied to the element and all its parent elements.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/currentCSSZoom)

#### Inherited from

`LitElement.currentCSSZoom`

***

### dataset

> `readonly` **dataset**: `DOMStringMap`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:16067

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dataset)

#### Inherited from

`LitElement.dataset`

***

### dir

> **dir**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13712

The **`HTMLElement.dir`** property indicates the text writing directionality of the content of the current element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dir)

#### Inherited from

`LitElement.dir`

***

### DOCUMENT\_FRAGMENT\_NODE

> `readonly` **DOCUMENT\_FRAGMENT\_NODE**: `11`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21851

node is a DocumentFragment node.

#### Inherited from

`LitElement.DOCUMENT_FRAGMENT_NODE`

***

### DOCUMENT\_NODE

> `readonly` **DOCUMENT\_NODE**: `9`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21847

node is a document.

#### Inherited from

`LitElement.DOCUMENT_NODE`

***

### DOCUMENT\_POSITION\_CONTAINED\_BY

> `readonly` **DOCUMENT\_POSITION\_CONTAINED\_BY**: `16`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21862

Set when other is a descendant of node.

#### Inherited from

`LitElement.DOCUMENT_POSITION_CONTAINED_BY`

***

### DOCUMENT\_POSITION\_CONTAINS

> `readonly` **DOCUMENT\_POSITION\_CONTAINS**: `8`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21860

Set when other is an ancestor of node.

#### Inherited from

`LitElement.DOCUMENT_POSITION_CONTAINS`

***

### DOCUMENT\_POSITION\_DISCONNECTED

> `readonly` **DOCUMENT\_POSITION\_DISCONNECTED**: `1`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21854

Set when node and other are not in the same tree.

#### Inherited from

`LitElement.DOCUMENT_POSITION_DISCONNECTED`

***

### DOCUMENT\_POSITION\_FOLLOWING

> `readonly` **DOCUMENT\_POSITION\_FOLLOWING**: `4`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21858

Set when other is following node.

#### Inherited from

`LitElement.DOCUMENT_POSITION_FOLLOWING`

***

### DOCUMENT\_POSITION\_IMPLEMENTATION\_SPECIFIC

> `readonly` **DOCUMENT\_POSITION\_IMPLEMENTATION\_SPECIFIC**: `32`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21863

#### Inherited from

`LitElement.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC`

***

### DOCUMENT\_POSITION\_PRECEDING

> `readonly` **DOCUMENT\_POSITION\_PRECEDING**: `2`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21856

Set when other is preceding node.

#### Inherited from

`LitElement.DOCUMENT_POSITION_PRECEDING`

***

### DOCUMENT\_TYPE\_NODE

> `readonly` **DOCUMENT\_TYPE\_NODE**: `10`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21849

node is a doctype.

#### Inherited from

`LitElement.DOCUMENT_TYPE_NODE`

***

### draggable

> **draggable**: `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13718

The **`draggable`** property of the HTMLElement interface gets and sets a Boolean primitive indicating if the element is draggable.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/draggable)

#### Inherited from

`LitElement.draggable`

***

### ELEMENT\_NODE

> `readonly` **ELEMENT\_NODE**: `1`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21834

node is an element.

#### Inherited from

`LitElement.ELEMENT_NODE`

***

### enterKeyHint

> **enterKeyHint**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11127

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/enterKeyHint)

#### Inherited from

`LitElement.enterKeyHint`

***

### ENTITY\_NODE

> `readonly` **ENTITY\_NODE**: `6`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21841

#### Inherited from

`LitElement.ENTITY_NODE`

***

### ENTITY\_REFERENCE\_NODE

> `readonly` **ENTITY\_REFERENCE\_NODE**: `5`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21840

#### Inherited from

`LitElement.ENTITY_REFERENCE_NODE`

***

### firstChild

> `readonly` **firstChild**: `ChildNode`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21676

The read-only **`firstChild`** property of the Node interface returns the node's first child in the tree, or `null` if the node has no children.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/firstChild)

#### Inherited from

`LitElement.firstChild`

***

### firstElementChild

> `readonly` **firstElementChild**: `Element`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22680

Returns the first child that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/firstElementChild)

#### Inherited from

`LitElement.firstElementChild`

***

### globe

> **globe**: `any`

Defined in: [elements/map/src/main.js:333](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L333)

The globe instance when using globe projection.
todo: define proper type

***

### hidden

> **hidden**: `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13724

The HTMLElement property **`hidden`** reflects the value of the element's `hidden` attribute.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/hidden)

#### Inherited from

`LitElement.hidden`

***

### id

> **id**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10756

The **`id`** property of the Element interface represents the element's identifier, reflecting the **`id`** global attribute.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/id)

#### Inherited from

`LitElement.id`

***

### inert

> **inert**: `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13730

The HTMLElement property **`inert`** reflects the value of the element's `inert` attribute.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inert)

#### Inherited from

`LitElement.inert`

***

### innerHTML

> **innerHTML**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10762

The **`innerHTML`** property of the Element interface gets or sets the HTML or XML markup contained within the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/innerHTML)

#### Inherited from

`LitElement.innerHTML`

***

### innerText

> **innerText**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13736

The **`innerText`** property of the HTMLElement interface represents the rendered text content of a node and its descendants.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/innerText)

#### Inherited from

`LitElement.innerText`

***

### inputMode

> **inputMode**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11129

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inputMode)

#### Inherited from

`LitElement.inputMode`

***

### interactions

> **interactions**: `object`

Defined in: [elements/map/src/main.js:312](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L312)

Object to store various map interactions (e.g., drag, zoom).

***

### isConnected

> `readonly` **isConnected**: `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21682

The read-only **`isConnected`** property of the Node interface returns a boolean indicating whether the node is connected (directly or indirectly) to a Document object.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isConnected)

#### Inherited from

`LitElement.isConnected`

***

### isContentEditable

> `readonly` **isContentEditable**: `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11131

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/isContentEditable)

#### Inherited from

`LitElement.isContentEditable`

***

### lang

> **lang**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13742

The **`lang`** property of the HTMLElement interface indicates the base language of an element's attribute values and text content, in the form of a MISSING: RFC(5646, 'BCP 47 language identifier tag')].

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/lang)

#### Inherited from

`LitElement.lang`

***

### last2dProjection

> **last2dProjection**: `ProjectionLike` = `"EPSG:3857"`

Defined in: [elements/map/src/main.js:262](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L262)

Stores the last 2D projection to switch back from globe view.

***

### lastChild

> `readonly` **lastChild**: `ChildNode`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21688

The read-only **`lastChild`** property of the Node interface returns the last child of the node, or `null` if there are no child nodes.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lastChild)

#### Inherited from

`LitElement.lastChild`

***

### lastElementChild

> `readonly` **lastElementChild**: `Element`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22686

Returns the last child that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/lastElementChild)

#### Inherited from

`LitElement.lastElementChild`

***

### localName

> `readonly` **localName**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10768

The **`Element.localName`** read-only property returns the local part of the qualified name of an element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/localName)

#### Inherited from

`LitElement.localName`

***

### map

> **map**: `Map`

Defined in: [elements/map/src/main.js:293](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L293)

The OpenLayers map instance.

***

### mapControls

> **mapControls**: `object`

Defined in: [elements/map/src/main.js:326](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L326)

Object to store map controls (e.g., custom buttons, geolocation).

***

### namespaceURI

> `readonly` **namespaceURI**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10774

The **`Element.namespaceURI`** read-only property returns the namespace URI of the element, or `null` if the element is not in a namespace.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/namespaceURI)

#### Inherited from

`LitElement.namespaceURI`

***

### nextElementSibling

> `readonly` **nextElementSibling**: `Element`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22003

Returns the first following sibling that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/nextElementSibling)

#### Inherited from

`LitElement.nextElementSibling`

***

### nextSibling

> `readonly` **nextSibling**: `ChildNode`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21694

The read-only **`nextSibling`** property of the Node interface returns the node immediately following the specified one in their parent's Node.childNodes, or returns `null` if the specified node is the last child in the parent element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nextSibling)

#### Inherited from

`LitElement.nextSibling`

***

### nodeName

> `readonly` **nodeName**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21700

The read-only **`nodeName`** property of Node returns the name of the current node as a string.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeName)

#### Inherited from

`LitElement.nodeName`

***

### nodeType

> `readonly` **nodeType**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21706

The read-only **`nodeType`** property of a Node interface is an integer that identifies what the node is.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeType)

#### Inherited from

`LitElement.nodeType`

***

### nodeValue

> **nodeValue**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21712

The **`nodeValue`** property of the Node interface returns or sets the value of the current node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeValue)

#### Inherited from

`LitElement.nodeValue`

***

### nonce?

> `optional` **nonce?**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:16069

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/nonce)

#### Inherited from

`LitElement.nonce`

***

### NOTATION\_NODE

> `readonly` **NOTATION\_NODE**: `12`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21852

#### Inherited from

`LitElement.NOTATION_NODE`

***

### offsetHeight

> `readonly` **offsetHeight**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13748

The **`offsetHeight`** read-only property of the HTMLElement interface returns the height of an element, including vertical padding and borders, as an integer.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetHeight)

#### Inherited from

`LitElement.offsetHeight`

***

### offsetLeft

> `readonly` **offsetLeft**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13754

The **`offsetLeft`** read-only property of the HTMLElement interface returns the number of pixels that the _upper left corner_ of the current element is offset to the left within the HTMLElement.offsetParent node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetLeft)

#### Inherited from

`LitElement.offsetLeft`

***

### offsetParent

> `readonly` **offsetParent**: `Element`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13760

The **`HTMLElement.offsetParent`** read-only property returns a reference to the element which is the closest (nearest in the containment hierarchy) positioned ancestor element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetParent)

#### Inherited from

`LitElement.offsetParent`

***

### offsetTop

> `readonly` **offsetTop**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13766

The **`offsetTop`** read-only property of the HTMLElement interface returns the distance from the outer border of the current element (including its margin) to the top padding edge of the HTMLelement.offsetParent, the _closest positioned_ ancestor element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetTop)

#### Inherited from

`LitElement.offsetTop`

***

### offsetWidth

> `readonly` **offsetWidth**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13772

The **`offsetWidth`** read-only property of the HTMLElement interface returns the layout width of an element as an integer.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetWidth)

#### Inherited from

`LitElement.offsetWidth`

***

### onabort

> **onabort**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12743

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/abort_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`UIEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onabort`

***

### onanimationcancel

> **onanimationcancel**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12745

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationcancel_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`AnimationEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onanimationcancel`

***

### onanimationend

> **onanimationend**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12747

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`AnimationEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onanimationend`

***

### onanimationiteration

> **onanimationiteration**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12749

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`AnimationEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onanimationiteration`

***

### onanimationstart

> **onanimationstart**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12751

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`AnimationEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onanimationstart`

***

### onauxclick

> **onauxclick**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12753

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/auxclick_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onauxclick`

***

### onbeforeinput

> **onbeforeinput**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12755

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/beforeinput_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`InputEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onbeforeinput`

***

### onbeforematch

> **onbeforematch**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12757

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/beforematch_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onbeforematch`

***

### onbeforetoggle

> **onbeforetoggle**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12759

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/beforetoggle_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`ToggleEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onbeforetoggle`

***

### onblur

> **onblur**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12761

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/blur_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`FocusEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onblur`

***

### oncancel

> **oncancel**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12763

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/cancel_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.oncancel`

***

### oncanplay

> **oncanplay**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12765

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplay_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.oncanplay`

***

### oncanplaythrough

> **oncanplaythrough**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12767

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplaythrough_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.oncanplaythrough`

***

### onchange

> **onchange**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12769

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/change_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onchange`

***

### onclick

> **onclick**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12771

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/click_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onclick`

***

### onclose

> **onclose**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12773

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/close_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onclose`

***

### oncontextlost

> **oncontextlost**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12775

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/contextlost_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.oncontextlost`

***

### oncontextmenu

> **oncontextmenu**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12777

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/contextmenu_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.oncontextmenu`

***

### oncontextrestored

> **oncontextrestored**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12779

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/contextrestored_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.oncontextrestored`

***

### oncopy

> **oncopy**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12781

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/copy_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`ClipboardEvent`

#### Returns

`any`

#### Inherited from

`LitElement.oncopy`

***

### oncuechange

> **oncuechange**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12783

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTrackElement/cuechange_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.oncuechange`

***

### oncut

> **oncut**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12785

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/cut_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`ClipboardEvent`

#### Returns

`any`

#### Inherited from

`LitElement.oncut`

***

### ondblclick

> **ondblclick**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12787

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/dblclick_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`MouseEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ondblclick`

***

### ondrag

> **ondrag**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12789

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drag_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`DragEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ondrag`

***

### ondragend

> **ondragend**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12791

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragend_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`DragEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ondragend`

***

### ondragenter

> **ondragenter**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12793

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragenter_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`DragEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ondragenter`

***

### ondragleave

> **ondragleave**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12795

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragleave_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`DragEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ondragleave`

***

### ondragover

> **ondragover**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12797

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragover_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`DragEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ondragover`

***

### ondragstart

> **ondragstart**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12799

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragstart_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`DragEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ondragstart`

***

### ondrop

> **ondrop**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12801

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drop_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`DragEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ondrop`

***

### ondurationchange

> **ondurationchange**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12803

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/durationchange_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.ondurationchange`

***

### onemptied

> **onemptied**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12805

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/emptied_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onemptied`

***

### onended

> **onended**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12807

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ended_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onended`

***

### onerror

> **onerror**: `OnErrorEventHandlerNonNull`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12809

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/error_event)

#### Inherited from

`LitElement.onerror`

***

### onfocus

> **onfocus**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12811

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/focus_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`FocusEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onfocus`

***

### onformdata

> **onformdata**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12813

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/formdata_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`FormDataEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onformdata`

***

### onfullscreenchange

> **onfullscreenchange**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10776

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenchange_event)

#### Parameters

##### this

`Element`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onfullscreenchange`

***

### onfullscreenerror

> **onfullscreenerror**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10778

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenerror_event)

#### Parameters

##### this

`Element`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onfullscreenerror`

***

### ongotpointercapture

> **ongotpointercapture**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12815

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/gotpointercapture_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ongotpointercapture`

***

### oninput

> **oninput**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12817

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/input_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.oninput`

***

### oninvalid

> **oninvalid**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12819

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/invalid_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.oninvalid`

***

### onkeydown

> **onkeydown**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12821

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keydown_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`KeyboardEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onkeydown`

***

### ~~onkeypress~~

> **onkeypress**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12827

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`KeyboardEvent`

#### Returns

`any`

#### Deprecated

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keypress_event)

#### Inherited from

`LitElement.onkeypress`

***

### onkeyup

> **onkeyup**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12829

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keyup_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`KeyboardEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onkeyup`

***

### onload

> **onload**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12831

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/load_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onload`

***

### onloadeddata

> **onloadeddata**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12833

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadeddata_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onloadeddata`

***

### onloadedmetadata

> **onloadedmetadata**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12835

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadedmetadata_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onloadedmetadata`

***

### onloadstart

> **onloadstart**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12837

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadstart_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onloadstart`

***

### onlostpointercapture

> **onlostpointercapture**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12839

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/lostpointercapture_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onlostpointercapture`

***

### onmousedown

> **onmousedown**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12841

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousedown_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`MouseEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onmousedown`

***

### onmouseenter

> **onmouseenter**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12843

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseenter_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`MouseEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onmouseenter`

***

### onmouseleave

> **onmouseleave**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12845

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseleave_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`MouseEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onmouseleave`

***

### onmousemove

> **onmousemove**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12847

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousemove_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`MouseEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onmousemove`

***

### onmouseout

> **onmouseout**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12849

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseout_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`MouseEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onmouseout`

***

### onmouseover

> **onmouseover**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12851

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseover_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`MouseEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onmouseover`

***

### onmouseup

> **onmouseup**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12853

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseup_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`MouseEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onmouseup`

***

### onpaste

> **onpaste**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12855

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/paste_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`ClipboardEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onpaste`

***

### onpause

> **onpause**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12857

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/pause_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onpause`

***

### onplay

> **onplay**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12859

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/play_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onplay`

***

### onplaying

> **onplaying**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12861

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/playing_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onplaying`

***

### onpointercancel

> **onpointercancel**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12863

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointercancel_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onpointercancel`

***

### onpointerdown

> **onpointerdown**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12865

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerdown_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onpointerdown`

***

### onpointerenter

> **onpointerenter**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12867

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerenter_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onpointerenter`

***

### onpointerleave

> **onpointerleave**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12869

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerleave_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onpointerleave`

***

### onpointermove

> **onpointermove**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12871

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointermove_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onpointermove`

***

### onpointerout

> **onpointerout**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12873

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerout_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onpointerout`

***

### onpointerover

> **onpointerover**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12875

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerover_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onpointerover`

***

### onpointerrawupdate

> **onpointerrawupdate**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12881

Available only in secure contexts.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerrawupdate_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onpointerrawupdate`

***

### onpointerup

> **onpointerup**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12883

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerup_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`PointerEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onpointerup`

***

### onprogress

> **onprogress**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12885

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/progress_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`ProgressEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onprogress`

***

### onratechange

> **onratechange**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12887

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ratechange_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onratechange`

***

### onreset

> **onreset**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12889

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/reset_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onreset`

***

### onresize

> **onresize**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12891

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement/resize_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`UIEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onresize`

***

### onscroll

> **onscroll**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12893

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scroll_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onscroll`

***

### onscrollend

> **onscrollend**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12895

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scrollend_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onscrollend`

***

### onsecuritypolicyviolation

> **onsecuritypolicyviolation**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12897

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/securitypolicyviolation_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`SecurityPolicyViolationEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onsecuritypolicyviolation`

***

### onseeked

> **onseeked**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12899

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeked_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onseeked`

***

### onseeking

> **onseeking**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12901

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeking_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onseeking`

***

### onselect

> **onselect**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12903

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/select_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onselect`

***

### onselectionchange

> **onselectionchange**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12905

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/selectionchange_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onselectionchange`

***

### onselectstart

> **onselectstart**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12907

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/selectstart_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onselectstart`

***

### onslotchange

> **onslotchange**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12909

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLSlotElement/slotchange_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onslotchange`

***

### onstalled

> **onstalled**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12911

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/stalled_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onstalled`

***

### onsubmit

> **onsubmit**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12913

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/submit_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`SubmitEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onsubmit`

***

### onsuspend

> **onsuspend**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12915

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/suspend_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onsuspend`

***

### ontimeupdate

> **ontimeupdate**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12917

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/timeupdate_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.ontimeupdate`

***

### ontoggle

> **ontoggle**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12919

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/toggle_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`ToggleEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ontoggle`

***

### ontouchcancel?

> `optional` **ontouchcancel?**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12921

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchcancel_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`TouchEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ontouchcancel`

***

### ontouchend?

> `optional` **ontouchend?**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12923

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchend_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`TouchEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ontouchend`

***

### ontouchmove?

> `optional` **ontouchmove?**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12925

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchmove_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`TouchEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ontouchmove`

***

### ontouchstart?

> `optional` **ontouchstart?**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12927

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchstart_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`TouchEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ontouchstart`

***

### ontransitioncancel

> **ontransitioncancel**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12929

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitioncancel_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`TransitionEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ontransitioncancel`

***

### ontransitionend

> **ontransitionend**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12931

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`TransitionEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ontransitionend`

***

### ontransitionrun

> **ontransitionrun**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12933

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionrun_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`TransitionEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ontransitionrun`

***

### ontransitionstart

> **ontransitionstart**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12935

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionstart_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`TransitionEvent`

#### Returns

`any`

#### Inherited from

`LitElement.ontransitionstart`

***

### onvolumechange

> **onvolumechange**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12937

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/volumechange_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onvolumechange`

***

### onwaiting

> **onwaiting**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12939

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/waiting_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Inherited from

`LitElement.onwaiting`

***

### ~~onwebkitanimationend~~

> **onwebkitanimationend**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12945

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Deprecated

This is a legacy alias of `onanimationend`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event)

#### Inherited from

`LitElement.onwebkitanimationend`

***

### ~~onwebkitanimationiteration~~

> **onwebkitanimationiteration**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12951

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Deprecated

This is a legacy alias of `onanimationiteration`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event)

#### Inherited from

`LitElement.onwebkitanimationiteration`

***

### ~~onwebkitanimationstart~~

> **onwebkitanimationstart**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12957

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Deprecated

This is a legacy alias of `onanimationstart`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event)

#### Inherited from

`LitElement.onwebkitanimationstart`

***

### ~~onwebkittransitionend~~

> **onwebkittransitionend**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12963

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`Event`

#### Returns

`any`

#### Deprecated

This is a legacy alias of `ontransitionend`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event)

#### Inherited from

`LitElement.onwebkittransitionend`

***

### onwheel

> **onwheel**: (`this`, `ev`) => `any`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:12965

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/wheel_event)

#### Parameters

##### this

`GlobalEventHandlers`

##### ev

`WheelEvent`

#### Returns

`any`

#### Inherited from

`LitElement.onwheel`

***

### outerHTML

> **outerHTML**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10784

The **`outerHTML`** attribute of the Element DOM interface gets the serialized HTML fragment describing the element including its descendants.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/outerHTML)

#### Inherited from

`LitElement.outerHTML`

***

### outerText

> **outerText**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13778

The **`outerText`** property of the HTMLElement interface returns the same value as HTMLElement.innerText.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/outerText)

#### Inherited from

`LitElement.outerText`

***

### ownerDocument

> `readonly` **ownerDocument**: `Document`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10785

The read-only **`ownerDocument`** property of the Node interface returns the top-level document object of the node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/ownerDocument)

#### Inherited from

`LitElement.ownerDocument`

***

### parentElement

> `readonly` **parentElement**: `HTMLElement`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21724

The read-only **`parentElement`** property of Node interface returns the DOM node's parent Element, or `null` if the node either has no parent, or its parent isn't a DOM Element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentElement)

#### Inherited from

`LitElement.parentElement`

***

### parentNode

> `readonly` **parentNode**: `ParentNode`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21730

The read-only **`parentNode`** property of the Node interface returns the parent of the specified node in the DOM tree.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentNode)

#### Inherited from

`LitElement.parentNode`

***

### popover

> **popover**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13784

The **`popover`** property of the HTMLElement interface gets and sets an element's popover state via JavaScript (`'auto'`, `'hint'`, or `'manual'`), and can be used for feature detection.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/popover)

#### Inherited from

`LitElement.popover`

***

### prefix

> `readonly` **prefix**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10798

The **`Element.prefix`** read-only property returns the namespace prefix of the specified element, or `null` if no prefix is specified.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/prefix)

#### Inherited from

`LitElement.prefix`

***

### previousElementSibling

> `readonly` **previousElementSibling**: `Element`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22009

Returns the first preceding sibling that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/previousElementSibling)

#### Inherited from

`LitElement.previousElementSibling`

***

### previousSibling

> `readonly` **previousSibling**: `ChildNode`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21736

The read-only **`previousSibling`** property of the Node interface returns the node immediately preceding the specified one in its parent's or `null` if the specified node is the first in that list.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/previousSibling)

#### Inherited from

`LitElement.previousSibling`

***

### PROCESSING\_INSTRUCTION\_NODE

> `readonly` **PROCESSING\_INSTRUCTION\_NODE**: `7`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21843

node is a ProcessingInstruction node.

#### Inherited from

`LitElement.PROCESSING_INSTRUCTION_NODE`

***

### role

> **role**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2709

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/role)

#### Inherited from

`LitElement.role`

***

### scrollHeight

> `readonly` **scrollHeight**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10804

The **`scrollHeight`** read-only property of the Element interface is a measurement of the height of an element's content, including content not visible on the screen due to overflow.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollHeight)

#### Inherited from

`LitElement.scrollHeight`

***

### scrollLeft

> **scrollLeft**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10810

The **`scrollLeft`** property of the Element interface gets or sets the number of pixels by which an element's content is scrolled from its left edge.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollLeft)

#### Inherited from

`LitElement.scrollLeft`

***

### scrollTop

> **scrollTop**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10816

The **`scrollTop`** property of the Element interface gets or sets the number of pixels by which an element's content is scrolled from its top edge.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollTop)

#### Inherited from

`LitElement.scrollTop`

***

### scrollWidth

> `readonly` **scrollWidth**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10822

The **`scrollWidth`** read-only property of the Element interface is a measurement of the width of an element's content, including content not visible on the screen due to overflow.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollWidth)

#### Inherited from

`LitElement.scrollWidth`

***

### selectInteractions

> **selectInteractions**: `object`

Defined in: [elements/map/src/main.js:319](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L319)

Object to store selection interactions for the map.

***

### shadowRoot

> `readonly` **shadowRoot**: `ShadowRoot`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10828

The `Element.shadowRoot` read-only property represents the shadow root hosted by the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/shadowRoot)

#### Inherited from

`LitElement.shadowRoot`

***

### slot

> **slot**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10834

The **`slot`** property of the Element interface returns the name of the shadow DOM slot the element is inserted in.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/slot)

#### Inherited from

`LitElement.slot`

***

### spellcheck

> **spellcheck**: `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13790

The **`spellcheck`** property of the HTMLElement interface represents a boolean value that controls the spell-checking hint.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/spellcheck)

#### Inherited from

`LitElement.spellcheck`

***

### tabIndex

> **tabIndex**: `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:16071

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/tabIndex)

#### Inherited from

`LitElement.tabIndex`

***

### tagName

> `readonly` **tagName**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10840

The **`tagName`** read-only property of the Element interface returns the tag name of the element on which it's called.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/tagName)

#### Inherited from

`LitElement.tagName`

***

### TEXT\_NODE

> `readonly` **TEXT\_NODE**: `3`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21837

node is a Text node.

#### Inherited from

`LitElement.TEXT_NODE`

***

### title

> **title**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13796

The **`HTMLElement.title`** property represents the title of the element: the text usually displayed in a 'tooltip' popup when the mouse is over the node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/title)

#### Inherited from

`LitElement.title`

***

### translate

> **translate**: `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13802

The **`translate`** property of the HTMLElement interface indicates whether an element's attribute values and the values of its Text node children are to be translated when the page is localized, or whether to leave them unchanged.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/translate)

#### Inherited from

`LitElement.translate`

***

### writingSuggestions

> **writingSuggestions**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13808

The **`writingSuggestions`** property of the HTMLElement interface is a string indicating if browser-provided writing suggestions should be enabled under the scope of the element or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/writingSuggestions)

#### Inherited from

`LitElement.writingSuggestions`

***

### animationOptions

#### Get Signature

> **get** **animationOptions**(): [`EOxAnimationOptions`](../../map/type-aliases/EOxAnimationOptions.md)

Defined in: [elements/map/src/main.js:516](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L516)

Gets the current animation options.

##### Returns

[`EOxAnimationOptions`](../../map/type-aliases/EOxAnimationOptions.md)

The current animation options for the map.

#### Set Signature

> **set** **animationOptions**(`animationOptions`): `void`

Defined in: [elements/map/src/main.js:505](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L505)

Sets animation options for map view changes.

##### Parameters

###### animationOptions

[`EOxAnimationOptions`](../../map/type-aliases/EOxAnimationOptions.md)

The animation options.

##### Returns

`void`

***

### center

#### Get Signature

> **get** **center**(): `number`[]

Defined in: [elements/map/src/main.js:355](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L355)

Gets the current center coordinates of the map.

##### Returns

`number`[]

The current center of the map.

#### Set Signature

> **set** **center**(`center`): `void`

Defined in: [elements/map/src/main.js:341](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L341)

Sets the center of the map. If the new center is valid, updates the map's view.

##### Parameters

###### center

`number`[]

The new center coordinates [x, y].

##### Returns

`void`

***

### classList

#### Get Signature

> **get** **classList**(): `DOMTokenList`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10713

The **`Element.classList`** is a read-only property that returns a live DOMTokenList collection of the `class` attributes of the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/classList)

##### Returns

`DOMTokenList`

#### Set Signature

> **set** **classList**(`value`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10714

##### Parameters

###### value

`string`

##### Returns

`void`

#### Inherited from

`LitElement.classList`

***

### config

#### Get Signature

> **get** **config**(): [`ConfigObject`](../../map/type-aliases/ConfigObject.md)

Defined in: [elements/map/src/main.js:374](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L374)

Gets the current configuration of the map.

##### Returns

[`ConfigObject`](../../map/type-aliases/ConfigObject.md)

The map's configuration object.

#### Set Signature

> **set** **config**(`config`): `void`

Defined in: [elements/map/src/main.js:364](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L364)

Sets the configuration for the map.

##### Parameters

###### config

[`ConfigObject`](../../map/type-aliases/ConfigObject.md)

The configuration object.

##### Returns

`void`

***

### controls

#### Get Signature

> **get** **controls**(): [`ControlDictionary`](../../map/type-aliases/ControlDictionary.md)

Defined in: [elements/map/src/main.js:453](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L453)

Gets the current map controls.

##### Returns

[`ControlDictionary`](../../map/type-aliases/ControlDictionary.md)

The current controls applied to the map.

#### Set Signature

> **set** **controls**(`controls`): `void`

Defined in: [elements/map/src/main.js:443](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L443)

Sets the controls for the map. Allows configuring the `position` (e.g. "top-right"), `target` (to group controls in the same region together), and `orientation` ("vertical" or "horizontal"). Custom tools can be additionally slotted alongside native OL controls using matching `top-x` / `bottom-x` slot names.

##### Parameters

###### controls

[`ControlDictionary`](../../map/type-aliases/ControlDictionary.md)

A dictionary object of control configurations.

##### Returns

`void`

***

### globeConfig

#### Get Signature

> **get** **globeConfig**(): [`GlobeConfig`](../../map/type-aliases/GlobeConfig.md)

Defined in: [elements/map/src/main.js:634](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L634)

Gets the current globe configuration properties.

##### Returns

[`GlobeConfig`](../../map/type-aliases/GlobeConfig.md)

#### Set Signature

> **set** **globeConfig**(`globeConfig`): `void`

Defined in: [elements/map/src/main.js:625](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L625)

Sets the properties of the globe such as the terrain and the atmosphere.

##### Parameters

###### globeConfig

[`GlobeConfig`](../../map/type-aliases/GlobeConfig.md)

The globe configuration.

##### Returns

`void`

***

### globeEnabled

#### Get Signature

> **get** **globeEnabled**(): `boolean`

Defined in: [elements/map/src/main.js:587](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L587)

Gets the  Whether the globe is enabled.

##### Returns

`boolean`

Whether the globe is enabled.

#### Set Signature

> **set** **globeEnabled**(`globeEnabled`): `void`

Defined in: [elements/map/src/main.js:597](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L597)

Sets the  Whether the globe is enabled.

##### Parameters

###### globeEnabled

`boolean`

##### Returns

`void`

Whether the globe is enabled.

***

### layers

#### Get Signature

> **get** **layers**(): [`EoxLayer`](../../map/type-aliases/EoxLayer.md)[]

Defined in: [elements/map/src/main.js:477](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L477)

Gets the current layers of the map

##### Returns

[`EoxLayer`](../../map/type-aliases/EoxLayer.md)[]

The current layers applied to the map.

#### Set Signature

> **set** **layers**(`layers`): `void`

Defined in: [elements/map/src/main.js:462](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L462)

Sets the layers for the map.

##### Parameters

###### layers

[`EoxLayer`](../../map/type-aliases/EoxLayer.md)[]

An array of layer configurations.

##### Returns

`void`

***

### lonLatCenter

#### Get Signature

> **get** **lonLatCenter**(): `number`[]

Defined in: [elements/map/src/main.js:384](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L384)

Gets the current center of the map in longitude and latitude.

##### Returns

`number`[]

The geographic center [longitude, latitude].

***

### lonLatExtent

#### Get Signature

> **get** **lonLatExtent**(): `number`[]

Defined in: [elements/map/src/main.js:394](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L394)

Gets the current extent of the map in longitude and latitude.

##### Returns

`number`[]

The geographic extent [minLon, minLat, maxLon, maxLat].

***

### OLprojection

#### Get Signature

> **get** **OLprojection**(): `ProjectionLike`

Defined in: [elements/map/src/main.js:577](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L577)

Gets the openlayer map projection.

##### Returns

`ProjectionLike`

The map's openlayer code

***

### part

#### Get Signature

> **get** **part**(): `DOMTokenList`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10791

The **`part`** property of the Element interface represents the part identifier(s) of the element (i.e., set using the `part` attribute), returned as a DOMTokenList.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/part)

##### Returns

`DOMTokenList`

#### Set Signature

> **set** **part**(`value`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10792

##### Parameters

###### value

`string`

##### Returns

`void`

#### Inherited from

`LitElement.part`

***

### preventScroll

#### Get Signature

> **get** **preventScroll**(): `boolean`

Defined in: [elements/map/src/main.js:496](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L496)

Gets the current scroll interaction state.

##### Returns

`boolean`

`true` if scroll interactions are prevented, `false` otherwise.

#### Set Signature

> **set** **preventScroll**(`preventScroll`): `void`

Defined in: [elements/map/src/main.js:486](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L486)

Enables or disables scroll interactions on the map.

##### Parameters

###### preventScroll

`boolean`

Whether to prevent scroll interactions.

##### Returns

`void`

***

### projection

#### Get Signature

> **get** **projection**(): `ProjectionLike`

Defined in: [elements/map/src/main.js:567](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L567)

Gets the current map projection.

##### Returns

`ProjectionLike`

The map's projection code or "globe" if globe is enabled.

#### Set Signature

> **set** **projection**(`projection`): `void`

Defined in: [elements/map/src/main.js:525](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L525)

Sets the map's projection.

##### Parameters

###### projection

`ProjectionLike`

The projection code (e.g., "EPSG:3857") or "globe".

##### Returns

`void`

***

### style

#### Get Signature

> **get** **style**(): `CSSStyleDeclaration`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11119

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/style)

##### Returns

`CSSStyleDeclaration`

#### Set Signature

> **set** **style**(`cssText`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11120

##### Parameters

###### cssText

`string`

##### Returns

`void`

#### Inherited from

`LitElement.style`

***

### sync

#### Get Signature

> **get** **sync**(): `string`

Defined in: [elements/map/src/main.js:616](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L616)

Gets the current sync state of the map.

##### Returns

`string`

The ID of the map that this map is synced with.

#### Set Signature

> **set** **sync**(`sync`): `void`

Defined in: [elements/map/src/main.js:606](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L606)

Sets the sync state for the map.

##### Parameters

###### sync

`string`

The ID of the map to sync with.

##### Returns

`void`

***

### textContent

#### Get Signature

> **get** **textContent**(): `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11102

[MDN Reference](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)

##### Returns

`string`

#### Set Signature

> **set** **textContent**(`value`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11103

The **`textContent`** property of the Node interface represents the text content of the node and its descendants.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/textContent)

##### Parameters

###### value

`string`

##### Returns

`void`

#### Inherited from

`LitElement.textContent`

***

### zoom

#### Get Signature

> **get** **zoom**(): `number`

Defined in: [elements/map/src/main.js:415](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L415)

Gets the current zoom level of the map.

##### Returns

`number`

The current zoom level.

#### Set Signature

> **set** **zoom**(`zoom`): `void`

Defined in: [elements/map/src/main.js:403](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L403)

Sets the zoom level of the map and animates the change.

##### Parameters

###### zoom

`number`

The new zoom level.

##### Returns

`void`

***

### zoomExtent

#### Get Signature

> **get** **zoomExtent**(): `number`[]

Defined in: [elements/map/src/main.js:434](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L434)

Gets the current extent of the map.

##### Returns

`number`[]

The extent in current map projection.

#### Set Signature

> **set** **zoomExtent**(`extent`): `void`

Defined in: [elements/map/src/main.js:424](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L424)

Sets the zoom extent of the map.

##### Parameters

###### extent

`Extent`

The new zoom extent.

##### Returns

`void`

***

### addEventListener()

#### Call Signature

> **addEventListener**\<`K`\>(`type`, `listener`, `options?`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13839

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementEventMap`

##### Parameters

###### type

`K`

###### listener

(`this`, `ev`) => `any`

###### options?

`boolean` \| `AddEventListenerOptions`

##### Returns

`void`

##### Inherited from

`LitElement.addEventListener`

#### Call Signature

> **addEventListener**(`type`, `listener`, `options?`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13840

##### Parameters

###### type

`string`

###### listener

`EventListenerOrEventListenerObject`

###### options?

`boolean` \| `AddEventListenerOptions`

##### Returns

`void`

##### Inherited from

`LitElement.addEventListener`

***

### addOrUpdateLayer()

> **addOrUpdateLayer**(`json`): `any`

Defined in: [elements/map/src/main.js:644](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L644)

Adds or updates a layer on the map.

#### Parameters

##### json

[`EoxLayer`](../../map/type-aliases/EoxLayer.md)

The layer configuration in JSON format.

#### Returns

`any`

The added or updated layer.

***

### after()

> **after**(...`nodes`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:7953

Inserts nodes just after node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/after)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`LitElement.after`

***

### animate()

> **animate**(`keyframes`, `options?`): `Animation`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2921

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animate)

#### Parameters

##### keyframes

`Keyframe`[] \| `PropertyIndexedKeyframes`

##### options?

`number` \| `KeyframeAnimationOptions`

#### Returns

`Animation`

#### Inherited from

`LitElement.animate`

***

### append()

> **append**(...`nodes`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22694

Inserts nodes after the last child of node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/append)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`LitElement.append`

***

### appendChild()

> **appendChild**\<`T`\>(`node`): `T`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21748

The **`appendChild()`** method of the Node interface adds a node to the end of the list of children of a specified parent node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/appendChild)

#### Type Parameters

##### T

`T` *extends* `Node`

#### Parameters

##### node

`T`

#### Returns

`T`

#### Inherited from

`LitElement.appendChild`

***

### attachInternals()

> **attachInternals**(): `ElementInternals`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13814

The **`HTMLElement.attachInternals()`** method returns an ElementInternals object.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/attachInternals)

#### Returns

`ElementInternals`

#### Inherited from

`LitElement.attachInternals`

***

### attachShadow()

> **attachShadow**(`init`): `ShadowRoot`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10846

The **`Element.attachShadow()`** method attaches a shadow DOM tree to the specified element and returns a reference to its ShadowRoot.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/attachShadow)

#### Parameters

##### init

`ShadowRootInit`

#### Returns

`ShadowRoot`

#### Inherited from

`LitElement.attachShadow`

***

### before()

> **before**(...`nodes`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:7961

Inserts nodes just before node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/before)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`LitElement.before`

***

### blur()

> **blur**(): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:16073

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/blur)

#### Returns

`void`

#### Inherited from

`LitElement.blur`

***

### checkVisibility()

> **checkVisibility**(`options?`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10852

The **`checkVisibility()`** method of the Element interface checks whether the element is visible.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/checkVisibility)

#### Parameters

##### options?

`CheckVisibilityOptions`

#### Returns

`boolean`

#### Inherited from

`LitElement.checkVisibility`

***

### click()

> **click**(): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13820

The **`HTMLElement.click()`** method simulates a mouse click on an element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/click)

#### Returns

`void`

#### Inherited from

`LitElement.click`

***

### cloneNode()

> **cloneNode**(`subtree?`): `Node`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21754

The **`cloneNode()`** method of the Node interface returns a duplicate of the node on which this method was called.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/cloneNode)

#### Parameters

##### subtree?

`boolean`

#### Returns

`Node`

#### Inherited from

`LitElement.cloneNode`

***

### closest()

#### Call Signature

> **closest**\<`K`\>(`selector`): `HTMLElementTagNameMap`\[`K`\]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10858

The **`closest()`** method of the Element interface traverses the element and its parents (heading toward the document root) until it finds a node that matches the specified CSS selector.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/closest)

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementTagNameMap`

##### Parameters

###### selector

`K`

##### Returns

`HTMLElementTagNameMap`\[`K`\]

##### Inherited from

`LitElement.closest`

#### Call Signature

> **closest**\<`K`\>(`selector`): `SVGElementTagNameMap`\[`K`\]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10859

##### Type Parameters

###### K

`K` *extends* keyof `SVGElementTagNameMap`

##### Parameters

###### selector

`K`

##### Returns

`SVGElementTagNameMap`\[`K`\]

##### Inherited from

`LitElement.closest`

#### Call Signature

> **closest**\<`K`\>(`selector`): `MathMLElementTagNameMap`\[`K`\]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10860

##### Type Parameters

###### K

`K` *extends* keyof `MathMLElementTagNameMap`

##### Parameters

###### selector

`K`

##### Returns

`MathMLElementTagNameMap`\[`K`\]

##### Inherited from

`LitElement.closest`

#### Call Signature

> **closest**\<`E`\>(`selectors`): `E`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10861

##### Type Parameters

###### E

`E` *extends* `Element` = `Element`

##### Parameters

###### selectors

`string`

##### Returns

`E`

##### Inherited from

`LitElement.closest`

***

### compareDocumentPosition()

> **compareDocumentPosition**(`other`): `number`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21760

The **`compareDocumentPosition()`** method of the Node interface reports the position of its argument node relative to the node on which it is called.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/compareDocumentPosition)

#### Parameters

##### other

`Node`

#### Returns

`number`

#### Inherited from

`LitElement.compareDocumentPosition`

***

### computedStyleMap()

> **computedStyleMap**(): `StylePropertyMapReadOnly`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10867

The **`computedStyleMap()`** method of the Element interface returns a StylePropertyMapReadOnly interface which provides a read-only representation of a CSS declaration block that is an alternative to CSSStyleDeclaration.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/computedStyleMap)

#### Returns

`StylePropertyMapReadOnly`

#### Inherited from

`LitElement.computedStyleMap`

***

### contains()

> **contains**(`other`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21766

The **`contains()`** method of the Node interface returns a boolean value indicating whether a node is a descendant of a given node, that is the node itself, one of its direct children (Node.childNodes), one of the children's direct children, and so on.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/contains)

#### Parameters

##### other

`Node`

#### Returns

`boolean`

#### Inherited from

`LitElement.contains`

***

### disconnectedCallback()

> **disconnectedCallback**(): `void`

Defined in: [elements/map/src/main.js:725](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L725)

Lifecycle method called when the component is removed from the DOM.
Ensures that any associated event listeners or observers are properly disconnected.

#### Returns

`void`

#### Overrides

`LitElement.disconnectedCallback`

***

### dispatchEvent()

> **dispatchEvent**(`event`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11575

The **`dispatchEvent()`** method of the EventTarget sends an Event to the object, (synchronously) invoking the affected event listeners in the appropriate order.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/dispatchEvent)

#### Parameters

##### event

`Event`

#### Returns

`boolean`

#### Inherited from

`LitElement.dispatchEvent`

***

### firstUpdated()

> **firstUpdated**(): `void`

Defined in: [elements/map/src/main.js:708](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L708)

Lifecycle method called after the component's first update.
Sets up initial configurations like zoom extent.

#### Returns

`void`

#### Overrides

`LitElement.firstUpdated`

***

### focus()

> **focus**(`options?`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:16075

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/focus)

#### Parameters

##### options?

`FocusOptions`

#### Returns

`void`

#### Inherited from

`LitElement.focus`

***

### getAnimations()

> **getAnimations**(`options?`): `Animation`[]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2923

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAnimations)

#### Parameters

##### options?

`GetAnimationsOptions`

#### Returns

`Animation`[]

#### Inherited from

`LitElement.getAnimations`

***

### getAttribute()

> **getAttribute**(`qualifiedName`): `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10873

The **`getAttribute()`** method of the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttribute)

#### Parameters

##### qualifiedName

`string`

#### Returns

`string`

#### Inherited from

`LitElement.getAttribute`

***

### getAttributeNames()

> **getAttributeNames**(): `string`[]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10885

The **`getAttributeNames()`** method of the array.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNames)

#### Returns

`string`[]

#### Inherited from

`LitElement.getAttributeNames`

***

### getAttributeNode()

> **getAttributeNode**(`qualifiedName`): `Attr`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10891

Returns the specified attribute of the specified element, as an Attr node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNode)

#### Parameters

##### qualifiedName

`string`

#### Returns

`Attr`

#### Inherited from

`LitElement.getAttributeNode`

***

### getAttributeNodeNS()

> **getAttributeNodeNS**(`namespace`, `localName`): `Attr`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10897

The **`getAttributeNodeNS()`** method of the Element interface returns the namespaced Attr node of an element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNodeNS)

#### Parameters

##### namespace

`string`

##### localName

`string`

#### Returns

`Attr`

#### Inherited from

`LitElement.getAttributeNodeNS`

***

### getAttributeNS()

> **getAttributeNS**(`namespace`, `localName`): `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10879

The **`getAttributeNS()`** method of the Element interface returns the string value of the attribute with the specified namespace and name.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNS)

#### Parameters

##### namespace

`string`

##### localName

`string`

#### Returns

`string`

#### Inherited from

`LitElement.getAttributeNS`

***

### getBoundingClientRect()

> **getBoundingClientRect**(): `DOMRect`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10903

The **`Element.getBoundingClientRect()`** method returns a position relative to the viewport.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getBoundingClientRect)

#### Returns

`DOMRect`

#### Inherited from

`LitElement.getBoundingClientRect`

***

### getClientRects()

> **getClientRects**(): `DOMRectList`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10909

The **`getClientRects()`** method of the Element interface returns a collection of DOMRect objects that indicate the bounding rectangles for each CSS border box in a client.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getClientRects)

#### Returns

`DOMRectList`

#### Inherited from

`LitElement.getClientRects`

***

### getControlsTargets()

> **getControlsTargets**(): `object`

Defined in: [elements/map/src/main.js:740](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L740)

Returns a map's controls targets for interaction.

#### Returns

`object`

***

### getElementsByClassName()

> **getElementsByClassName**(`classNames`): `HTMLCollectionOf`\<`Element`\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10915

The Element method **`getElementsByClassName()`** returns a live specified class name or names.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByClassName)

#### Parameters

##### classNames

`string`

#### Returns

`HTMLCollectionOf`\<`Element`\>

#### Inherited from

`LitElement.getElementsByClassName`

***

### getElementsByTagName()

#### Call Signature

> **getElementsByTagName**\<`K`\>(`qualifiedName`): `HTMLCollectionOf`\<`HTMLElementTagNameMap`\[`K`\]\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10921

The **`Element.getElementsByTagName()`** method returns a live All descendants of the specified element are searched, but not the element itself.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByTagName)

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementTagNameMap`

##### Parameters

###### qualifiedName

`K`

##### Returns

`HTMLCollectionOf`\<`HTMLElementTagNameMap`\[`K`\]\>

##### Inherited from

`LitElement.getElementsByTagName`

#### Call Signature

> **getElementsByTagName**\<`K`\>(`qualifiedName`): `HTMLCollectionOf`\<`SVGElementTagNameMap`\[`K`\]\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10922

##### Type Parameters

###### K

`K` *extends* keyof `SVGElementTagNameMap`

##### Parameters

###### qualifiedName

`K`

##### Returns

`HTMLCollectionOf`\<`SVGElementTagNameMap`\[`K`\]\>

##### Inherited from

`LitElement.getElementsByTagName`

#### Call Signature

> **getElementsByTagName**\<`K`\>(`qualifiedName`): `HTMLCollectionOf`\<`MathMLElementTagNameMap`\[`K`\]\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10923

##### Type Parameters

###### K

`K` *extends* keyof `MathMLElementTagNameMap`

##### Parameters

###### qualifiedName

`K`

##### Returns

`HTMLCollectionOf`\<`MathMLElementTagNameMap`\[`K`\]\>

##### Inherited from

`LitElement.getElementsByTagName`

#### Call Signature

> **getElementsByTagName**\<`K`\>(`qualifiedName`): `HTMLCollectionOf`\<`HTMLElementDeprecatedTagNameMap`\[`K`\]\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10925

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementDeprecatedTagNameMap`

##### Parameters

###### qualifiedName

`K`

##### Returns

`HTMLCollectionOf`\<`HTMLElementDeprecatedTagNameMap`\[`K`\]\>

##### Deprecated

##### Inherited from

`LitElement.getElementsByTagName`

#### Call Signature

> **getElementsByTagName**(`qualifiedName`): `HTMLCollectionOf`\<`Element`\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10926

##### Parameters

###### qualifiedName

`string`

##### Returns

`HTMLCollectionOf`\<`Element`\>

##### Inherited from

`LitElement.getElementsByTagName`

***

### getElementsByTagNameNS()

#### Call Signature

> **getElementsByTagNameNS**(`namespaceURI`, `localName`): `HTMLCollectionOf`\<`HTMLElement`\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10932

The **`Element.getElementsByTagNameNS()`** method returns a live HTMLCollection of elements with the given tag name belonging to the given namespace.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByTagNameNS)

##### Parameters

###### namespaceURI

`"http://www.w3.org/1999/xhtml"`

###### localName

`string`

##### Returns

`HTMLCollectionOf`\<`HTMLElement`\>

##### Inherited from

`LitElement.getElementsByTagNameNS`

#### Call Signature

> **getElementsByTagNameNS**(`namespaceURI`, `localName`): `HTMLCollectionOf`\<`SVGElement`\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10933

##### Parameters

###### namespaceURI

`"http://www.w3.org/2000/svg"`

###### localName

`string`

##### Returns

`HTMLCollectionOf`\<`SVGElement`\>

##### Inherited from

`LitElement.getElementsByTagNameNS`

#### Call Signature

> **getElementsByTagNameNS**(`namespaceURI`, `localName`): `HTMLCollectionOf`\<`MathMLElement`\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10934

##### Parameters

###### namespaceURI

`"http://www.w3.org/1998/Math/MathML"`

###### localName

`string`

##### Returns

`HTMLCollectionOf`\<`MathMLElement`\>

##### Inherited from

`LitElement.getElementsByTagNameNS`

#### Call Signature

> **getElementsByTagNameNS**(`namespace`, `localName`): `HTMLCollectionOf`\<`Element`\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10935

##### Parameters

###### namespace

`string`

###### localName

`string`

##### Returns

`HTMLCollectionOf`\<`Element`\>

##### Inherited from

`LitElement.getElementsByTagNameNS`

***

### getFlatLayersArray()

> **getFlatLayersArray**(`layers`): [`AnyLayer`](../../map/type-aliases/AnyLayer.md)[]

Defined in: [elements/map/src/main.js:827](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L827)

Returns a flat array of all map layers, including nested layers within groups.

Note: If you want to get all layers without groups, use the native OpenLayers `getAllLayers` method:
https://openlayers.org/en/latest/apidoc/module-ol_Map-Map.html#getAllLayers

#### Parameters

##### layers

[`AnyLayer`](../../map/type-aliases/AnyLayer.md)[]

Array of OpenLayers layers, possibly containing groups.

#### Returns

[`AnyLayer`](../../map/type-aliases/AnyLayer.md)[]

layers - Flattened array of input layers

***

### getHTML()

> **getHTML**(`options?`): `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10941

The **`getHTML()`** method of the Element interface is used to serialize an element's DOM to an HTML string.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getHTML)

#### Parameters

##### options?

`GetHTMLOptions`

#### Returns

`string`

#### Inherited from

`LitElement.getHTML`

***

### getLayerById()

> **getLayerById**(`layerId`): [`AnyLayerWithSource`](../../map/type-aliases/AnyLayerWithSource.md)

Defined in: [elements/map/src/main.js:681](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L681)

Retrieves a layer from the map by its ID.

#### Parameters

##### layerId

`string`

The ID of the layer to retrieve.

#### Returns

[`AnyLayerWithSource`](../../map/type-aliases/AnyLayerWithSource.md)

The layer object.

***

### getRootNode()

> **getRootNode**(`options?`): `Node`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21772

The **`getRootNode()`** method of the Node interface returns the context object's root, which optionally includes the shadow root if it is available.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/getRootNode)

#### Parameters

##### options?

`GetRootNodeOptions`

#### Returns

`Node`

#### Inherited from

`LitElement.getRootNode`

***

### hasAttribute()

> **hasAttribute**(`qualifiedName`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10947

The **`Element.hasAttribute()`** method returns a **Boolean** value indicating whether the specified element has the specified attribute or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttribute)

#### Parameters

##### qualifiedName

`string`

#### Returns

`boolean`

#### Inherited from

`LitElement.hasAttribute`

***

### hasAttributeNS()

> **hasAttributeNS**(`namespace`, `localName`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10953

The **`hasAttributeNS()`** method of the Element interface returns a boolean value indicating whether the current element has the specified attribute with the specified namespace.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttributeNS)

#### Parameters

##### namespace

`string`

##### localName

`string`

#### Returns

`boolean`

#### Inherited from

`LitElement.hasAttributeNS`

***

### hasAttributes()

> **hasAttributes**(): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10959

The **`hasAttributes()`** method of the Element interface returns a boolean value indicating whether the current element has any attributes or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttributes)

#### Returns

`boolean`

#### Inherited from

`LitElement.hasAttributes`

***

### hasChildNodes()

> **hasChildNodes**(): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21778

The **`hasChildNodes()`** method of the Node interface returns a boolean value indicating whether the given Node has child nodes or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/hasChildNodes)

#### Returns

`boolean`

#### Inherited from

`LitElement.hasChildNodes`

***

### hasPointerCapture()

> **hasPointerCapture**(`pointerId`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10965

The **`hasPointerCapture()`** method of the pointer capture for the pointer identified by the given pointer ID.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasPointerCapture)

#### Parameters

##### pointerId

`number`

#### Returns

`boolean`

#### Inherited from

`LitElement.hasPointerCapture`

***

### hidePopover()

> **hidePopover**(): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13826

The **`hidePopover()`** method of the HTMLElement interface hides a popover element (i.e., one that has a valid `popover` attribute) by removing it from the top layer and styling it with `display: none`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/hidePopover)

#### Returns

`void`

#### Inherited from

`LitElement.hidePopover`

***

### insertAdjacentElement()

> **insertAdjacentElement**(`where`, `element`): `Element`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10971

The **`insertAdjacentElement()`** method of the relative to the element it is invoked upon.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentElement)

#### Parameters

##### where

`InsertPosition`

##### element

`Element`

#### Returns

`Element`

#### Inherited from

`LitElement.insertAdjacentElement`

***

### insertAdjacentHTML()

> **insertAdjacentHTML**(`position`, `string`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10977

The **`insertAdjacentHTML()`** method of the the resulting nodes into the DOM tree at a specified position.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentHTML)

#### Parameters

##### position

`InsertPosition`

##### string

`string`

#### Returns

`void`

#### Inherited from

`LitElement.insertAdjacentHTML`

***

### insertAdjacentText()

> **insertAdjacentText**(`where`, `data`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10983

The **`insertAdjacentText()`** method of the Element interface, given a relative position and a string, inserts a new text node at the given position relative to the element it is called from.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentText)

#### Parameters

##### where

`InsertPosition`

##### data

`string`

#### Returns

`void`

#### Inherited from

`LitElement.insertAdjacentText`

***

### insertBefore()

> **insertBefore**\<`T`\>(`node`, `child`): `T`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21784

The **`insertBefore()`** method of the Node interface inserts a node before a _reference node_ as a child of a specified _parent node_.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/insertBefore)

#### Type Parameters

##### T

`T` *extends* `Node`

#### Parameters

##### node

`T`

##### child

`Node`

#### Returns

`T`

#### Inherited from

`LitElement.insertBefore`

***

### isDefaultNamespace()

> **isDefaultNamespace**(`namespace`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21790

The **`isDefaultNamespace()`** method of the Node interface accepts a namespace URI as an argument.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isDefaultNamespace)

#### Parameters

##### namespace

`string`

#### Returns

`boolean`

#### Inherited from

`LitElement.isDefaultNamespace`

***

### isEqualNode()

> **isEqualNode**(`otherNode`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21796

The **`isEqualNode()`** method of the Node interface tests whether two nodes are equal.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isEqualNode)

#### Parameters

##### otherNode

`Node`

#### Returns

`boolean`

#### Inherited from

`LitElement.isEqualNode`

***

### isSameNode()

> **isSameNode**(`otherNode`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21802

The **`isSameNode()`** method of the Node interface is a legacy alias the for the `===` strict equality operator.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isSameNode)

#### Parameters

##### otherNode

`Node`

#### Returns

`boolean`

#### Inherited from

`LitElement.isSameNode`

***

### lookupNamespaceURI()

> **lookupNamespaceURI**(`prefix`): `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21808

The **`lookupNamespaceURI()`** method of the Node interface takes a prefix as parameter and returns the namespace URI associated with it on the given node if found (and `null` if not).

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lookupNamespaceURI)

#### Parameters

##### prefix

`string`

#### Returns

`string`

#### Inherited from

`LitElement.lookupNamespaceURI`

***

### lookupPrefix()

> **lookupPrefix**(`namespace`): `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21814

The **`lookupPrefix()`** method of the Node interface returns a string containing the prefix for a given namespace URI, if present, and `null` if not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lookupPrefix)

#### Parameters

##### namespace

`string`

#### Returns

`string`

#### Inherited from

`LitElement.lookupPrefix`

***

### mapResizeEvent()

> **mapResizeEvent**(`entry`): `void`

Defined in: [elements/map/src/main.js:690](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L690)

Internal method to handle a resize event for the map container.

#### Parameters

##### entry

`ResizeObserverEntry`

The ResizeObserverEntry triggering the resize

#### Returns

`void`

***

### matches()

> **matches**(`selectors`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10989

The **`matches()`** method of the Element interface tests whether the element would be selected by the specified CSS selector.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/matches)

#### Parameters

##### selectors

`string`

#### Returns

`boolean`

#### Inherited from

`LitElement.matches`

***

### normalize()

> **normalize**(): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21820

The **`normalize()`** method of the Node interface puts the specified node and all of its sub-tree into a _normalized_ form.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/normalize)

#### Returns

`void`

#### Inherited from

`LitElement.normalize`

***

### parseFeature()

> **parseFeature**(`features`): `any`

Defined in: [elements/map/src/main.js:758](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L758)

Converts an array of OpenLayers features into a GeoJSON object.

#### Parameters

##### features

`Feature`\<`Geometry`, \{\[`x`: `string`\]: `any`; \}\>[]

An array of OpenLayers features to be converted.

#### Returns

`any`

- A GeoJSON object representing the provided features.

***

### parseTextToFeature()

> **parseTextToFeature**(`text`, `vectorLayer`, `EOxMap`, `replaceFeatures?`, `animate?`, `isUser?`, `options?`): `void`

Defined in: [elements/map/src/main.js:775](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L775)

This function reads text and attempts to parse it as GeoJSON, KML, or TopoJSON.
If successful, it adds the parsed features to the map.

#### Parameters

##### text

`string`

The string containing the geographic data to be parsed.

##### vectorLayer

`VectorLayer`\<`VectorSource`\<`any`\>, `any`\>

The vector layer to which the parsed features will be added.

##### EOxMap

`EOxMap`

An instance of EOxMap, used here for context and potentially for further operations like event dispatching.

##### replaceFeatures?

`boolean`

Optional boolean flag indicating whether to replace the existing features with the new ones.

##### animate?

`boolean`

Optional boolean flag indicating whether to animate the map on feature change.

##### isUser?

`boolean` = `false`

Optional boolean flag indicating whether the parse was user-initiated.

##### options?

Pass `{ fitView: false }` to add features without moving the view, or `dataProjection` to specify the input CRS explicitly.

###### dataProjection?

`string`

###### fitView?

`boolean` = `true`

#### Returns

`void`

***

### prepend()

> **prepend**(...`nodes`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22702

Inserts nodes before the first child of node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/prepend)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`LitElement.prepend`

***

### querySelector()

#### Call Signature

> **querySelector**\<`K`\>(`selectors`): `HTMLElementTagNameMap`\[`K`\]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22708

Returns the first element that is a descendant of node that matches selectors.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/querySelector)

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`HTMLElementTagNameMap`\[`K`\]

##### Inherited from

`LitElement.querySelector`

#### Call Signature

> **querySelector**\<`K`\>(`selectors`): `SVGElementTagNameMap`\[`K`\]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22709

##### Type Parameters

###### K

`K` *extends* keyof `SVGElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`SVGElementTagNameMap`\[`K`\]

##### Inherited from

`LitElement.querySelector`

#### Call Signature

> **querySelector**\<`K`\>(`selectors`): `MathMLElementTagNameMap`\[`K`\]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22710

##### Type Parameters

###### K

`K` *extends* keyof `MathMLElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`MathMLElementTagNameMap`\[`K`\]

##### Inherited from

`LitElement.querySelector`

#### Call Signature

> **querySelector**\<`K`\>(`selectors`): `HTMLElementDeprecatedTagNameMap`\[`K`\]

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22712

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementDeprecatedTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`HTMLElementDeprecatedTagNameMap`\[`K`\]

##### Deprecated

##### Inherited from

`LitElement.querySelector`

#### Call Signature

> **querySelector**\<`E`\>(`selectors`): `E`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22713

##### Type Parameters

###### E

`E` *extends* `Element` = `Element`

##### Parameters

###### selectors

`string`

##### Returns

`E`

##### Inherited from

`LitElement.querySelector`

***

### querySelectorAll()

#### Call Signature

> **querySelectorAll**\<`K`\>(`selectors`): `NodeListOf`\<`HTMLElementTagNameMap`\[`K`\]\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22719

Returns all element descendants of node that match selectors.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/querySelectorAll)

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`NodeListOf`\<`HTMLElementTagNameMap`\[`K`\]\>

##### Inherited from

`LitElement.querySelectorAll`

#### Call Signature

> **querySelectorAll**\<`K`\>(`selectors`): `NodeListOf`\<`SVGElementTagNameMap`\[`K`\]\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22720

##### Type Parameters

###### K

`K` *extends* keyof `SVGElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`NodeListOf`\<`SVGElementTagNameMap`\[`K`\]\>

##### Inherited from

`LitElement.querySelectorAll`

#### Call Signature

> **querySelectorAll**\<`K`\>(`selectors`): `NodeListOf`\<`MathMLElementTagNameMap`\[`K`\]\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22721

##### Type Parameters

###### K

`K` *extends* keyof `MathMLElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`NodeListOf`\<`MathMLElementTagNameMap`\[`K`\]\>

##### Inherited from

`LitElement.querySelectorAll`

#### Call Signature

> **querySelectorAll**\<`K`\>(`selectors`): `NodeListOf`\<`HTMLElementDeprecatedTagNameMap`\[`K`\]\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22723

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementDeprecatedTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`NodeListOf`\<`HTMLElementDeprecatedTagNameMap`\[`K`\]\>

##### Deprecated

##### Inherited from

`LitElement.querySelectorAll`

#### Call Signature

> **querySelectorAll**\<`E`\>(`selectors`): `NodeListOf`\<`E`\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22724

##### Type Parameters

###### E

`E` *extends* `Element` = `Element`

##### Parameters

###### selectors

`string`

##### Returns

`NodeListOf`\<`E`\>

##### Inherited from

`LitElement.querySelectorAll`

***

### registerProjection()

> **registerProjection**(`name`, `projection`, `extent?`): `void`

Defined in: [elements/map/src/main.js:814](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L814)

Registers a projection under a given name using a proj4 definition.
This allows OpenLayers to recognize and work with custom or predefined projections.

#### Parameters

##### name

`string`

The name of the projection (e.g., "EPSG:4326").

##### projection

`string` \| `ProjectionDefinition`

The proj4 projection definition string or object.

##### extent?

`Extent` = `undefined`

Optional extent for the projection. Defines the coordinate system's valid area.

#### Returns

`void`

***

### registerProjectionFromCode()

> **registerProjectionFromCode**(`code`): `Promise`\<`Projection`\>

Defined in: [elements/map/src/main.js:802](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L802)

Registers a projection by code, looking up unknown definitions on spatialreference.org by default.

#### Parameters

##### code

`string` \| `number`

An authority-qualified code (e.g., 'EPSG:4326') or a numeric EPSG code (e.g., 4326).

#### Returns

`Promise`\<`Projection`\>

- A promise that resolves to the registered projection.

***

### releasePointerCapture()

> **releasePointerCapture**(`pointerId`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10995

The **`releasePointerCapture()`** method of the previously set for a specific (PointerEvent) _pointer_.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/releasePointerCapture)

#### Parameters

##### pointerId

`number`

#### Returns

`void`

#### Inherited from

`LitElement.releasePointerCapture`

***

### remove()

> **remove**(): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:7967

Removes node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/remove)

#### Returns

`void`

#### Inherited from

`LitElement.remove`

***

### removeAttribute()

> **removeAttribute**(`qualifiedName`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11001

The Element method **`removeAttribute()`** removes the attribute with the specified name from the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttribute)

#### Parameters

##### qualifiedName

`string`

#### Returns

`void`

#### Inherited from

`LitElement.removeAttribute`

***

### removeAttributeNode()

> **removeAttributeNode**(`attr`): `Attr`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11013

The **`removeAttributeNode()`** method of the Element interface removes the specified Attr node from the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttributeNode)

#### Parameters

##### attr

`Attr`

#### Returns

`Attr`

#### Inherited from

`LitElement.removeAttributeNode`

***

### removeAttributeNS()

> **removeAttributeNS**(`namespace`, `localName`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11007

The **`removeAttributeNS()`** method of the If you are working with HTML and you don't need to specify the requested attribute as being part of a specific namespace, use the Element.removeAttribute() method instead.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttributeNS)

#### Parameters

##### namespace

`string`

##### localName

`string`

#### Returns

`void`

#### Inherited from

`LitElement.removeAttributeNS`

***

### removeChild()

> **removeChild**\<`T`\>(`child`): `T`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21826

The **`removeChild()`** method of the Node interface removes a child node from the DOM and returns the removed node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/removeChild)

#### Type Parameters

##### T

`T` *extends* `Node`

#### Parameters

##### child

`T`

#### Returns

`T`

#### Inherited from

`LitElement.removeChild`

***

### removeControl()

> **removeControl**(`id`): `void`

Defined in: [elements/map/src/main.js:671](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L671)

Removes a control from the map by its ID.

#### Parameters

##### id

`string`

The ID of the control to remove.

#### Returns

`void`

***

### removeEventListener()

#### Call Signature

> **removeEventListener**\<`K`\>(`type`, `listener`, `options?`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13841

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementEventMap`

##### Parameters

###### type

`K`

###### listener

(`this`, `ev`) => `any`

###### options?

`boolean` \| `EventListenerOptions`

##### Returns

`void`

##### Inherited from

`LitElement.removeEventListener`

#### Call Signature

> **removeEventListener**(`type`, `listener`, `options?`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13842

##### Parameters

###### type

`string`

###### listener

`EventListenerOrEventListenerObject`

###### options?

`boolean` \| `EventListenerOptions`

##### Returns

`void`

##### Inherited from

`LitElement.removeEventListener`

***

### removeInteraction()

> **removeInteraction**(`id`): `void`

Defined in: [elements/map/src/main.js:653](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L653)

Removes an interaction from the map by its ID.

#### Parameters

##### id

`string` \| `number`

The ID of the interaction to remove.

#### Returns

`void`

***

### removeSelect()

> **removeSelect**(`id`): `void`

Defined in: [elements/map/src/main.js:662](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L662)

Removes a select interaction from the map by its ID.

#### Parameters

##### id

`string` \| `number`

The ID of the select interaction to remove.

#### Returns

`void`

***

### replaceChild()

> **replaceChild**\<`T`\>(`node`, `child`): `T`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21832

The **`replaceChild()`** method of the Node interface replaces a child node within the given (parent) node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/replaceChild)

#### Type Parameters

##### T

`T` *extends* `Node`

#### Parameters

##### node

`Node`

##### child

`T`

#### Returns

`T`

#### Inherited from

`LitElement.replaceChild`

***

### replaceChildren()

> **replaceChildren**(...`nodes`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22732

Replace all children of node with nodes, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/replaceChildren)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`LitElement.replaceChildren`

***

### replaceWith()

> **replaceWith**(...`nodes`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:7975

Replaces node with nodes, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/replaceWith)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`LitElement.replaceWith`

***

### requestFullscreen()

> **requestFullscreen**(`options?`): `Promise`\<`void`\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11019

The **`Element.requestFullscreen()`** method issues an asynchronous request to make the element be displayed in fullscreen mode.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/requestFullscreen)

#### Parameters

##### options?

`FullscreenOptions`

#### Returns

`Promise`\<`void`\>

#### Inherited from

`LitElement.requestFullscreen`

***

### requestPointerLock()

> **requestPointerLock**(`options?`): `Promise`\<`void`\>

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11025

The **`requestPointerLock()`** method of the Element interface lets you asynchronously ask for the pointer to be locked on the given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/requestPointerLock)

#### Parameters

##### options?

`PointerLockOptions`

#### Returns

`Promise`\<`void`\>

#### Inherited from

`LitElement.requestPointerLock`

***

### scroll()

#### Call Signature

> **scroll**(`options?`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11031

The **`scroll()`** method of the Element interface scrolls the element to a particular set of coordinates inside a given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scroll)

##### Parameters

###### options?

`ScrollToOptions`

##### Returns

`void`

##### Inherited from

`LitElement.scroll`

#### Call Signature

> **scroll**(`x`, `y`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11032

##### Parameters

###### x

`number`

###### y

`number`

##### Returns

`void`

##### Inherited from

`LitElement.scroll`

***

### scrollBy()

#### Call Signature

> **scrollBy**(`options?`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11038

The **`scrollBy()`** method of the Element interface scrolls an element by the given amount.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollBy)

##### Parameters

###### options?

`ScrollToOptions`

##### Returns

`void`

##### Inherited from

`LitElement.scrollBy`

#### Call Signature

> **scrollBy**(`x`, `y`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11039

##### Parameters

###### x

`number`

###### y

`number`

##### Returns

`void`

##### Inherited from

`LitElement.scrollBy`

***

### scrollIntoView()

> **scrollIntoView**(`arg?`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11045

The Element interface's **`scrollIntoView()`** method scrolls the element's ancestor containers such that the element on which `scrollIntoView()` is called is visible to the user.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollIntoView)

#### Parameters

##### arg?

`boolean` \| `ScrollIntoViewOptions`

#### Returns

`void`

#### Inherited from

`LitElement.scrollIntoView`

***

### scrollTo()

#### Call Signature

> **scrollTo**(`options?`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11051

The **`scrollTo()`** method of the Element interface scrolls to a particular set of coordinates inside a given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollTo)

##### Parameters

###### options?

`ScrollToOptions`

##### Returns

`void`

##### Inherited from

`LitElement.scrollTo`

#### Call Signature

> **scrollTo**(`x`, `y`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11052

##### Parameters

###### x

`number`

###### y

`number`

##### Returns

`void`

##### Inherited from

`LitElement.scrollTo`

***

### setAttribute()

> **setAttribute**(`qualifiedName`, `value`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11058

The **`setAttribute()`** method of the Element interface sets the value of an attribute on the specified element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttribute)

#### Parameters

##### qualifiedName

`string`

##### value

`string`

#### Returns

`void`

#### Inherited from

`LitElement.setAttribute`

***

### setAttributeNode()

> **setAttributeNode**(`attr`): `Attr`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11070

The **`setAttributeNode()`** method of the Element interface adds a new Attr node to the specified element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNode)

#### Parameters

##### attr

`Attr`

#### Returns

`Attr`

#### Inherited from

`LitElement.setAttributeNode`

***

### setAttributeNodeNS()

> **setAttributeNodeNS**(`attr`): `Attr`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11076

The **`setAttributeNodeNS()`** method of the Element interface adds a new namespaced Attr node to an element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNodeNS)

#### Parameters

##### attr

`Attr`

#### Returns

`Attr`

#### Inherited from

`LitElement.setAttributeNodeNS`

***

### setAttributeNS()

> **setAttributeNS**(`namespace`, `qualifiedName`, `value`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11064

`setAttributeNS` adds a new attribute or changes the value of an attribute with the given namespace and name.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNS)

#### Parameters

##### namespace

`string`

##### qualifiedName

`string`

##### value

`string`

#### Returns

`void`

#### Inherited from

`LitElement.setAttributeNS`

***

### setHTMLUnsafe()

> **setHTMLUnsafe**(`html`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11082

The **`setHTMLUnsafe()`** method of the Element interface is used to parse a string of HTML into a DocumentFragment, optionally filtering out unwanted elements and attributes, and those that don't belong in the context, and then using it to replace the element's subtree in the DOM.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setHTMLUnsafe)

#### Parameters

##### html

`string`

#### Returns

`void`

#### Inherited from

`LitElement.setHTMLUnsafe`

***

### setPointerCapture()

> **setPointerCapture**(`pointerId`): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11088

The **`setPointerCapture()`** method of the _capture target_ of future pointer events.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setPointerCapture)

#### Parameters

##### pointerId

`number`

#### Returns

`void`

#### Inherited from

`LitElement.setPointerCapture`

***

### setResizeObserver()

> **setResizeObserver**(`observer`): `void`

Defined in: [elements/map/src/main.js:748](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L748)

Set map resize observer instance.

#### Parameters

##### observer

`ResizeObserver`

#### Returns

`void`

***

### showPopover()

> **showPopover**(): `void`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13832

The **`showPopover()`** method of the HTMLElement interface shows a Popover_API element (i.e., one that has a valid `popover` attribute) by adding it to the top layer.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/showPopover)

#### Returns

`void`

#### Inherited from

`LitElement.showPopover`

***

### toggleAttribute()

> **toggleAttribute**(`qualifiedName`, `force?`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11094

The **`toggleAttribute()`** method of the present and adding it if it is not present) on the given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/toggleAttribute)

#### Parameters

##### qualifiedName

`string`

##### force?

`boolean`

#### Returns

`boolean`

#### Inherited from

`LitElement.toggleAttribute`

***

### togglePopover()

> **togglePopover**(`options?`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13838

The **`togglePopover()`** method of the HTMLElement interface toggles a Popover_API element (i.e., one that has a valid `popover` attribute) between the hidden and showing states.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/togglePopover)

#### Parameters

##### options?

`boolean`

#### Returns

`boolean`

#### Inherited from

`LitElement.togglePopover`

***

### ~~webkitMatchesSelector()~~

> **webkitMatchesSelector**(`selectors`): `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11100

#### Parameters

##### selectors

`string`

#### Returns

`boolean`

#### Deprecated

This is a legacy alias of `matches`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/matches)

#### Inherited from

`LitElement.webkitMatchesSelector`

## rendering

### renderOptions

> `readonly` **renderOptions**: `RenderOptions`

Defined in: node\_modules/lit-element/development/lit-element.d.ts:88

#### Inherited from

`LitElement.renderOptions`

***

### renderRoot

> `readonly` **renderRoot**: `HTMLElement` \| `DocumentFragment`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:491

Node or ShadowRoot into which element DOM should be rendered. Defaults
to an open shadowRoot.

#### Inherited from

`LitElement.renderRoot`

***

### createRenderRoot()

> `protected` **createRenderRoot**(): `HTMLElement` \| `DocumentFragment`

Defined in: node\_modules/lit-element/development/lit-element.d.ts:93

#### Returns

`HTMLElement` \| `DocumentFragment`

#### Inherited from

`LitElement.createRenderRoot`

***

### render()

> **render**(): `TemplateResult`\<`1`\>

Defined in: [elements/map/src/main.js:832](https://github.com/EOX-A/EOxElements/blob/5ec15b250d08445ebc9d66cd282885f7881c3bde/elements/map/src/main.js#L832)

Invoked on each update to perform rendering tasks. This method may return
any value renderable by lit-html's `ChildPart` - typically a
`TemplateResult`. Setting properties inside this method will *not* trigger
the element to update.

#### Returns

`TemplateResult`\<`1`\>

#### Overrides

`LitElement.render`

## updates

### hasUpdated

> **hasUpdated**: `boolean`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:509

Is set to `true` after the first update. The element code cannot assume
that `renderRoot` exists before the element `hasUpdated`.

#### Inherited from

`LitElement.hasUpdated`

***

### isUpdatePending

> **isUpdatePending**: `boolean`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:503

True if there is a pending update as a result of calling `requestUpdate()`.
Should only be read.

#### Inherited from

`LitElement.isUpdatePending`

***

### updateComplete

#### Get Signature

> **get** **updateComplete**(): `Promise`\<`boolean`\>

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:686

Returns a Promise that resolves when the element has completed updating.
The Promise value is a boolean that is `true` if the element completed the
update without triggering another update. The Promise result is `false` if
a property was set inside `updated()`. If the Promise is rejected, an
exception was thrown during the update.

To await additional asynchronous work, override the `getUpdateComplete`
method. For example, it is sometimes useful to await a rendered element
before fulfilling this Promise. To do this, first await
`super.getUpdateComplete()`, then any subsequent state.

##### Returns

`Promise`\<`boolean`\>

A promise of a boolean that resolves to true if the update completed
    without triggering another update.

#### Inherited from

`LitElement.updateComplete`

***

### enableUpdating()

> `protected` **enableUpdating**(`_requestedUpdate`): `void`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:577

Note, this method should be considered final and not overridden. It is
overridden on the element instance with a function that triggers the first
update.

#### Parameters

##### \_requestedUpdate

`boolean`

#### Returns

`void`

#### Inherited from

`LitElement.enableUpdating`

***

### getUpdateComplete()

> `protected` **getUpdateComplete**(): `Promise`\<`boolean`\>

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:710

Override point for the `updateComplete` promise.

It is not safe to override the `updateComplete` getter directly due to a
limitation in TypeScript which means it is not possible to call a
superclass getter (e.g. `super.updateComplete.then(...)`) when the target
language is ES5 (https://github.com/microsoft/TypeScript/issues/338).
This method should be overridden instead. For example:

```ts
class MyElement extends LitElement {
  override async getUpdateComplete() {
    const result = await super.getUpdateComplete();
    await this._myChild.updateComplete;
    return result;
  }
}
```

#### Returns

`Promise`\<`boolean`\>

A promise of a boolean that resolves to true if the update completed
    without triggering another update.

#### Inherited from

`LitElement.getUpdateComplete`

***

### performUpdate()

> `protected` **performUpdate**(): `void`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:646

Performs an element update. Note, if an exception is thrown during the
update, `firstUpdated` and `updated` will not be called.

Call `performUpdate()` to immediately process a pending update. This should
generally not be needed, but it can be done in rare cases when you need to
update synchronously.

#### Returns

`void`

#### Inherited from

`LitElement.performUpdate`

***

### requestUpdate()

> **requestUpdate**(`name?`, `oldValue?`, `options?`): `void`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:613

Requests an update which is processed asynchronously. This should be called
when an element should update based on some state not triggered by setting
a reactive property. In this case, pass no arguments. It should also be
called when manually implementing a property setter. In this case, pass the
property `name` and `oldValue` to ensure that any configured property
options are honored.

#### Parameters

##### name?

`PropertyKey`

name of requesting property

##### oldValue?

`unknown`

old value of requesting property

##### options?

`PropertyDeclaration`

property options to use instead of the previously
    configured options

#### Returns

`void`

#### Inherited from

`LitElement.requestUpdate`

***

### scheduleUpdate()

> `protected` **scheduleUpdate**(): `void` \| `Promise`\<`unknown`\>

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:635

Schedules an element update. You can override this method to change the
timing of updates by returning a Promise. The update will await the
returned Promise, and you should resolve the Promise to allow the update
to proceed. If this method is overridden, `super.scheduleUpdate()`
must be called.

For instance, to schedule updates to occur just before the next frame:

```ts
override protected async scheduleUpdate(): Promise<unknown> {
  await new Promise((resolve) => requestAnimationFrame(() => resolve()));
  super.scheduleUpdate();
}
```

#### Returns

`void` \| `Promise`\<`unknown`\>

#### Inherited from

`LitElement.scheduleUpdate`

***

### shouldUpdate()

> `protected` **shouldUpdate**(`_changedProperties`): `boolean`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:719

Controls whether or not `update()` should be called when the element requests
an update. By default, this method always returns `true`, but this can be
customized to control when to update.

#### Parameters

##### \_changedProperties

`PropertyValueMap`\<`any`\> \| `Map`\<`PropertyKey`, `unknown`\>

Map of changed properties with old values

#### Returns

`boolean`

#### Inherited from

`LitElement.shouldUpdate`

***

### update()

> `protected` **update**(`changedProperties`): `void`

Defined in: node\_modules/lit-element/development/lit-element.d.ts:101

Updates the element. This method reflects property values to attributes
and calls `render` to render DOM via lit-html. Setting properties inside
this method will *not* trigger another update.

#### Parameters

##### changedProperties

`PropertyValueMap`\<`any`\> \| `Map`\<`PropertyKey`, `unknown`\>

Map of changed properties with old values

#### Returns

`void`

#### Inherited from

`LitElement.update`

***

### updated()

> `protected` **updated**(`_changedProperties`): `void`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:740

Invoked whenever the element is updated. Implement to perform
post-updating tasks via DOM APIs, for example, focusing an element.

Setting properties inside this method will trigger the element to update
again after this update cycle completes.

#### Parameters

##### \_changedProperties

`PropertyValueMap`\<`any`\> \| `Map`\<`PropertyKey`, `unknown`\>

Map of changed properties with old values

#### Returns

`void`

#### Inherited from

`LitElement.updated`

***

### willUpdate()

> `protected` **willUpdate**(`_changedProperties`): `void`

Defined in: node\_modules/@lit/reactive-element/development/reactive-element.d.ts:668

Invoked before `update()` to compute values needed during the update.

Implement `willUpdate` to compute property values that depend on other
properties and are used in the rest of the update process.

```ts
willUpdate(changedProperties) {
  // only need to check changed properties for an expensive computation.
  if (changedProperties.has('firstName') || changedProperties.has('lastName')) {
    this.sha = computeSHA(`${this.firstName} ${this.lastName}`);
  }
}

render() {
  return html`SHA: ${this.sha}`;
}
```

#### Parameters

##### \_changedProperties

`PropertyValueMap`\<`any`\> \| `Map`\<`PropertyKey`, `unknown`\>

#### Returns

`void`

#### Inherited from

`LitElement.willUpdate`
