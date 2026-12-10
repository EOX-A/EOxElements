import Overlay from "ol/Overlay.js";
import { dispatchElementEvent } from "@eox/elements-utils";
import "../components/tooltip";
import { createLayer } from "./generate";
import Feature from "ol/Feature";
import RenderFeature from "ol/render/Feature";
import VectorLayer from "ol/layer/Vector";
import { createEmpty, extend, isEmpty } from "ol/extent";
import { getUid } from "ol/util";
import VectorTile from "ol/layer/VectorTile";
import ImageWMS from "ol/source/ImageWMS.js";
import TileWMS from "ol/source/TileWMS.js";
import registerProj4 from "./register-proj4";
import { get as getProjection, transform } from "ol/proj.js";
import proj4 from "proj4";
import { unByKey } from "ol/Observable.js";

/**
 * @typedef {import('../main').EOxMap} EOxMap
 * @typedef {import("../layers").EoxLayer} EoxLayer
 * @typedef {import("../types").SelectLayer} SelectLayer
 * @typedef {import("../types").AnyLayer} AnyLayer
 * @typedef {import("../types").SelectLayerWithFeatures} SelectLayerWithFeatures
 * @typedef {import("../types").SelectOptions} SelectOptions
 * @typedef {import("../types").DrawOptions} DrawOptions
 */

/**
 * Class representing the EOxSelectInteraction.
 * Handles the selection interaction for a specified layer, including highlighting features,
 * displaying tooltips, and panning into selected features.
 */
export class EOxSelectInteraction {
  /**
   * @param {EOxMap} eoxMap - Instance of the EOxMap class.
   * @param {import("../types").SelectLayer} anyLayer - Layer for selection.
   * @param {SelectOptions} options - Options for the selection interaction.
   */
  constructor(eoxMap, anyLayer, options) {
    /** @type {import("ol/events").EventsKey[]} */
    this.subscriptionKeys = [];
    this.eoxMap = eoxMap;
    this.selectLayer = anyLayer;
    this.options = options;
    this.active = options.active || anyLayer.getVisible();
    this.panIn = options.panIn || false;
    this.tooltip = options.tooltip === false ? false : true;

    // Retrieve or create the tooltip overlay for displaying feature information
    const existingTooltip = this.eoxMap.map.getOverlayById("eox-map-tooltip");

    /** @type {import("ol").Overlay} **/
    let overlay;

    if (this.tooltip) {
      if (existingTooltip) {
        this.tooltipElement = existingTooltip.getElement();
        overlay = existingTooltip;
      } else {
        this.tooltipElement =
          this.eoxMap.querySelector("eox-map-tooltip") ||
          this.eoxMap.querySelector("[is=eox-map-tooltip]") ||
          options.overlay?.element;

        if (this.tooltipElement) {
          overlay = new Overlay({
            // @ts-expect-error - Type 'Element' is missing the following properties from type 'HTMLElement'
            element: this.tooltipElement,
            position: undefined,
            offset: [0, 0],
            positioning: "top-left",
            className: "eox-map-tooltip",
            id: "eox-map-tooltip",
            ...options.overlay,
          });
          /** @type {HTMLElement} */ (
            /** @type {HTMLElement} */ (overlay.getElement()).parentNode
          ).style.position = "fixed";
          this.eoxMap.map.addOverlay(overlay);
        }
      }
    }
    // Set up event listeners to handle pointer leave events
    this.pointerLeaveListener = () => {
      if (options.condition !== "pointermove") return;
      overlay?.setPosition(undefined);
      // Clear the hover highlight, otherwise it stays stuck
      if (this.selectedFids?.length) {
        this.selectedFids = [];
        this.selectStyleLayer?.changed();
        window.eoxMapGlobe?.highlightEntitiesById(
          this.eoxMap,
          this.selectLayer,
        );
      }
    };
    const updatePointerLeaveTarget = () => {
      this.pointerLeaveTarget?.removeEventListener(
        "pointerleave",
        this.pointerLeaveListener,
      );
      this.pointerLeaveTarget = eoxMap.map.getTargetElement();
      this.pointerLeaveTarget?.addEventListener(
        "pointerleave",
        this.pointerLeaveListener,
      );
    };
    this.subscriptionKeys.push(
      eoxMap.map.on("change:target", updatePointerLeaveTarget),
    );
    updatePointerLeaveTarget();

    const pickedCoordinate = (
      /** @type {{ coordinate: import("ol/coordinate").Coordinate }} */ event,
    ) => {
      // If a projection is specified, use it to transform the coordinates
      // Otherwise, default to EPSG:4326
      if (options?.projection) {
        // Register the projection if it is not already registered
        if (!proj4.defs(options.projection?.name)) {
          proj4.defs(
            options.projection?.name,
            options?.projection?.proj4_string,
          );
          registerProj4();
        }
      }
      const outProjection = getProjection(
        options?.projection?.name || "EPSG:4326",
      );
      const mapProjection = eoxMap.map.getView().getProjection().getCode();
      const coordinates = transform(
        event.coordinate,
        mapProjection,
        outProjection,
      );

      return {
        lon: coordinates[0].toFixed(options?.precision || 2),
        lat: coordinates[1].toFixed(options?.precision || 2),
      };
    };

    const hasAllZeros = (obj) => {
      // Check if the object has no zero values
      return Object.values(obj).every((value) => value === 0);
    };

    // If the selectLayer is a VectorLayer or VectorTile, set up the selection styling layer
    if (
      this.selectLayer instanceof VectorLayer ||
      this.selectLayer instanceof VectorTile
    ) {
      /** @type {Array<string|number>} **/
      this.selectedFids = [];

      // Set up the layer for the selection styling
      let layerDefinition;
      if (this.options.layer) {
        layerDefinition = this.options.layer;
      } else {
        const originalJsonDefinition = this.selectLayer.get("_jsonDefinition");
        layerDefinition = {
          ...originalJsonDefinition,
          style: options.style,
          properties: {
            id: this.selectLayer.get("id") + "_select",
          },
          source: {
            type: originalJsonDefinition.type,
          },
        };
      }
      layerDefinition.renderMode = "vector";
      delete layerDefinition.interactions;

      // Create a new layer for the selection styling
      this.selectStyleLayer =
        /** @type {VectorLayer<import("ol/source").Vector>|VectorTile<import("ol/source").VectorTile>} */ (
          createLayer(eoxMap, layerDefinition)
        );
      const selectLayerSource = this.selectLayer.getSource();
      //@ts-expect-error - TODO
      this.selectStyleLayer.setSource(selectLayerSource);
      const attachToMap = () => this.selectStyleLayer.setMap(this.eoxMap.map);

      // Defer attach for in-flight Vector sources to avoid a duplicate requests.
      if (this.selectLayer instanceof VectorLayer) {
        const vectorSource = /** @type {import("ol/source/Vector").default} */ (
          selectLayerSource
        );
        const hasFeatures = !!vectorSource.getFeatures().length;
        if (hasFeatures) {
          attachToMap();
        } else {
          this.subscriptionKeys.push(
            vectorSource.once("featuresloadend", attachToMap),
            vectorSource.once("featuresloaderror", attachToMap),
          );
        }
      } else {
        attachToMap();
      }

      // Set up the initial style for the selection layer
      const initialStyle = this.selectStyleLayer.getStyleFunction();
      this.selectStyleLayer.setStyle(
        /**
         * @param {import("ol/Feature").FeatureLike} feature
         * @param {number} resolution
         * **/
        (feature, resolution) => {
          if (
            this.selectedFids.length &&
            this.selectedFids.includes(this.getId(feature))
          ) {
            return initialStyle(feature, resolution); // Apply style only if the feature is selected
          }
          return null;
        },
      );

      /**
       * Selects a feature, or clears the selection without one, as a pointer event on the map does.
       * @param {import("ol/Feature").FeatureLike | undefined} feature
       * @param {import("../types").SelectPointer} pointer
       */
      this.selectFeature = (feature, pointer) => {
        if (!this.active) return;
        const currentZoom = this.eoxMap.map.getView().getZoom();
        if (
          currentZoom < this.selectLayer.getMinZoom() ||
          currentZoom > this.selectLayer.getMaxZoom()
        ) {
          return;
        }

        const hadSelection = this.selectedFids.length > 0;
        const newSelectFids = feature ? [this.getId(feature)] : [];
        const idChanged = this.selectedFids[0] !== newSelectFids[0];
        this.selectedFids = newSelectFids;
        if (idChanged) {
          this.selectStyleLayer.changed();
          window.eoxMapGlobe?.highlightEntitiesById(
            this.eoxMap,
            this.selectLayer,
          );
          if (feature && this.panIn) this.panIntoFeature(feature);
        }

        if (feature && this.tooltipElement) {
          // @ts-expect-error TODO
          this.tooltipElement.feature = feature;
          if (options?.coordinates && pointer.coordinate) {
            // add the picked coordinates to the html
            Object.assign(
              // @ts-expect-error TODO
              feature?.values_,
              pickedCoordinate({ coordinate: pointer.coordinate }),
            );
          }
        }
        if (this.eoxMap.globe) {
          if (feature)
            window.eoxMapGlobe?.placeTooltip(
              this.eoxMap,
              this,
              feature,
              pointer.pixel,
            );
          // Only its own tooltip, not one another layer showed for the same event.
          else if (hadSelection && this.tooltip)
            window.eoxMapGlobe?.hideTooltip(this.eoxMap);
        } else if (overlay) {
          const xPosition =
            pointer.pixel[0] > this.eoxMap.offsetWidth / 2 ? "right" : "left";
          const yPosition =
            pointer.pixel[1] > this.eoxMap.offsetHeight / 2 ? "bottom" : "top";
          overlay.setPositioning(`${yPosition}-${xPosition}`);
          overlay.setPosition(feature ? pointer.coordinate : null);
        }
        const isHover = options.condition === "pointermove";
        const isInternalSelect = options.id === "SelectLayerClickInteraction";
        dispatchElementEvent(this.eoxMap, "select", {
          detail: {
            id: options.id,
            originalEvent: pointer.originalEvent,
            feature: feature,
          },
          bubbles: false,
          composed: false,
          activity: !isHover && !isInternalSelect,
          action: "select",
          originalEvent: pointer.originalEvent,
        });
      };

      /**
       * Listener to handle selection events
       * @param {import("ol/MapBrowserEvent").default} event
       * **/
      this.listener = (event) => {
        if (!this.active || event.dragging) {
          return;
        }
        const feature = this.eoxMap.map.forEachFeatureAtPixel(
          event.pixel,
          (feature) => feature,
          { layerFilter: (candidate) => candidate === this.selectLayer },
        );
        this.selectFeature(feature, {
          pixel: event.pixel,
          coordinate: event.coordinate,
          originalEvent: event,
        });
      };

      // Set up the map event listener for the specified condition (e.g., click, pointermove)
      this.eoxMap.map.on(options.condition || "click", this.listener);

      // Set up the map event listener for the specified condition (e.g., click, pointermove)
      this.subscriptionKeys.push(
        this.selectLayer.on("change:opacity", () => {
          this.selectStyleLayer.setOpacity(this.selectLayer.getOpacity());
        }),
        this.selectLayer.on("change:visible", () => {
          const visible = this.selectLayer.getVisible();
          this.selectStyleLayer.setVisible(visible);
          this.setActive(visible);
        }),
      );

      // Set up the map event listener for the specified condition (e.g., click, pointermove)
      this.changeSourceListener = () => {
        //@ts-expect-error - TODO
        this.selectStyleLayer.setSource(this.selectLayer.getSource());
      };

      this.selectLayer.on("change:source", this.changeSourceListener);

      // Set up the map event listener for the specified condition (e.g., click, pointermove)
      this.changeLayerListener = () => {
        if (eoxMap.getLayerById(anyLayer.get("id"))) {
          // If a select layer exists, keep it in current activation state
          // (active/inactive) and assign it (and the overlay) to the map
          this.selectStyleLayer?.setMap(this.eoxMap.map);
          overlay?.setMap(this.eoxMap.map);
        } else {
          // If the selection layer does not exist any more,
          // remove layer association and remove the overlay from the map
          this.selectStyleLayer?.setMap(null);
          overlay?.setMap(null);
        }
      };
      this.subscriptionKeys.push(
        eoxMap.map.getLayerGroup().on("change", this.changeLayerListener),
      );

      /**
       * Adds a listener on pointermove
       * the listener is more complex than `l === selectLayer` to
       * prevent multiple select-interactions from overriding eachother
       */
      this.pointerMoveListener = (e) => {
        if (e.dragging) return;
        eoxMap.map.getTargetElement().style.cursor =
          eoxMap.map.hasFeatureAtPixel(e.pixel, {
            layerFilter: (l) =>
              l
                .get("_jsonDefinition")
                ?.interactions?.find(
                  (i) => i.type == "select" && i.options?.condition === "click",
                ),
            ...options.atPixelOptions,
          })
            ? options.cursor || "pointer"
            : this.eoxMap.interactions.drawInteraction?.getActive()
              ? "crosshair"
              : "auto";
      };
      eoxMap.map.on("pointermove", this.pointerMoveListener);
    }
    if (
      this.selectLayer.getSource() instanceof ImageWMS ||
      this.selectLayer.getSource() instanceof TileWMS
    ) {
      // If the selectLayer is an ImageWMS or TileWMS, set up the selection if there is a tooltip
      /**
       * Listener to handle selection events
       * @param {import("ol/MapBrowserEvent").default} event
       * **/
      this.listener = (event) => {
        if (!this.active || event.dragging) {
          return;
        }

        const viewResolution = eoxMap.map.getView().getResolution();
        const url = /** @type {ImageWMS | TileWMS} */ (
          this.selectLayer.getSource()
        ).getFeatureInfoUrl(
          event.coordinate,
          viewResolution,
          eoxMap.map.getView().getProjection(),
          { INFO_FORMAT: "application/json" },
        );
        if (url) {
          fetch(url)
            .then((response) => response.text())
            .then((responseFeature) => {
              // Fetch features at the clicked pixel
              if (overlay) {
                const xPosition =
                  event.pixel[0] > this.eoxMap.offsetWidth / 2
                    ? "right"
                    : "left";
                const yPosition =
                  event.pixel[1] > this.eoxMap.offsetHeight / 2
                    ? "bottom"
                    : "top";
                overlay.setPositioning(`${yPosition}-${xPosition}`);
              }

              if (responseFeature && this.tooltipElement) {
                const responseJson = JSON.parse(responseFeature);
                let html;
                if (
                  responseJson.type === "FeatureCollection" &&
                  responseJson.features.length > 0
                ) {
                  html = responseJson.features[0];
                } else if (responseJson.type === "Feature") {
                  html = responseJson;

                  this.tooltipElement.innerHTML = `<pre>${JSON.stringify(html.properties, null, 2)}</pre>`;
                } else {
                  overlay?.setPosition(null); // Hide the tooltip if no responseFeature
                }
                // add the picked coordinates to the html
                if (options?.coordinates && html) {
                  Object.assign(html?.properties, pickedCoordinate(event));
                }

                // create a new ol feature from the response
                const featureData = new Feature({
                  ...html?.properties,
                });
                // @ts-expect-error TODO
                this.tooltipElement.feature = featureData;
                overlay.setPosition(html ? event.coordinate : null);
              }
            });
        }
      };
      // Set up the map event to click when the layer is wms or wms-tile
      if (options.condition == "click") {
        this.eoxMap.map.on(options.condition, this.listener);
      }
    }

    if (this.selectLayer.getProperties()?.type === "WebGLTile") {
      // If the selectLayer is a WebGLTile, set up the selection if there is a tooltip
      /**
       * Listener to handle selection events
       * @param {import("ol/MapBrowserEvent").default}
       event
       * **/

      this.listener = (event) => {
        if (!this.active || event.dragging) {
          return;
        }

        const data = this.selectLayer.getData(event.pixel);
        if (data) {
          if (overlay) {
            const xPosition =
              event.pixel[0] > this.eoxMap.offsetWidth / 2 ? "right" : "left";
            const yPosition =
              event.pixel[1] > this.eoxMap.offsetHeight / 2 ? "bottom" : "top";
            overlay.setPositioning(`${yPosition}-${xPosition}`);
            overlay.setPosition(event.coordinate);
            let html = {};
            //@ts-expect-error we do not expect type DataView
            for (const [i, value] of data.entries()) {
              const key = (i + 1).toString();
              html[`band${key}`] = value; // Log each key-value pair in the data object
            }
            if (hasAllZeros(html)) {
              // If the html object has zero values, do not render the tooltip
              overlay?.setPosition(null); // Hide the tooltip if there are zero values
            }
            // If the html object has no zero values, add the picked coordinates
            else if (this.tooltipElement) {
              // add the picked coordinates to the html
              if (options?.coordinates) {
                Object.assign(html, pickedCoordinate(event));
              }

              // create a new ol feature from the response
              const featureData = new Feature({
                ...html,
              });
              // @ts-expect-error TODO
              this.tooltipElement.feature = featureData;
              overlay.setPosition(
                Object.keys(html).length > 0 ? event.coordinate : null,
              );
            }
          }
        } else {
          overlay?.setPosition(null);
        }
      };
      // Set up the map event listener for the specified condition (e.g., click, pointermove)
      this.eoxMap.map.on(options.condition || "click", this.listener);
    }
  }

  /**
   * Sets the active state of the interaction.
   * @param {boolean} active - Whether the interaction should be active.
   */
  setActive(active) {
    this.active = active;
  }

  /**
   * Pans the map to the specified feature or extent.
   * @param {Feature | RenderFeature | import("ol/extent").Extent} featureOrExtent - The feature or extent to pan to.
   * @param {import("ol/View").FitOptions} [options] - Additional options for the panning animation.
   */
  panIntoFeature = (featureOrExtent, options) => {
    const fitOptions = options || { duration: 750 };
    const extent =
      featureOrExtent instanceof Feature ||
      featureOrExtent instanceof RenderFeature
        ? featureOrExtent.getGeometry().getExtent()
        : featureOrExtent;
    const view = this.eoxMap.map.getView();
    if (!this.eoxMap.globe || !window.eoxMapGlobe) {
      view.fit(extent, fitOptions);
      return;
    }
    const { center, zoom } = window.eoxMapGlobe.getViewForExtent(
      this.eoxMap,
      extent,
      fitOptions.padding,
    );
    view.animate(
      {
        center,
        zoom: Math.min(zoom, fitOptions.maxZoom ?? Infinity),
        // As `view.fit`, instant without a duration; `view.animate` takes 1 s.
        duration: fitOptions.duration ?? 0,
        easing: fitOptions.easing,
      },
      // `view.animate` reads any argument but a trailing callback as an animation.
      fitOptions.callback ?? (() => {}),
    );
  };

  /**
   * Highlights features by their IDs and optionally pans into their extent.
   * @param {Array<string | number>} ids - Array of feature IDs to highlight.
   * @param {object} [fitOptions] - Options for panning into the highlighted features.
   */
  highlightById(ids, fitOptions) {
    this.selectedFids = ids;
    if (ids.length && fitOptions) {
      const extent = createEmpty();
      if (this.selectLayer instanceof VectorLayer) {
        const source = this.selectLayer.getSource();
        // The hidden 2D map loads no url in 3D; the globe loads its own copies.
        const globeFeatures = this.eoxMap.globe
          ? (window.eoxMapGlobe?.getLayerFeatures(
              this.eoxMap,
              this.selectLayer.get("id"),
            ) ?? [])
          : [];
        for (const id of this.selectedFids) {
          const copy = globeFeatures.find((f) => this.getId(f) === id);
          const geometry = (
            source.getFeatureById(id) ??
            (copy && window.eoxMapGlobe?.getMapFeature(this.eoxMap, copy))
          )?.getGeometry();
          if (geometry) extend(extent, geometry.getExtent());
        }
      } else if (this.selectLayer instanceof VectorTile) {
        const map = this.eoxMap.map;
        const allRenderedFeatures = this.selectLayer.getFeaturesInExtent(
          map.getView().calculateExtent(map.getSize()),
        );
        for (let i = 0; i < allRenderedFeatures.length; i++) {
          const renderFeature = allRenderedFeatures[i];
          if (this.selectedFids.includes(this.getId(renderFeature))) {
            extend(extent, renderFeature.getGeometry().getExtent());
          }
        }
      }
      if (!isEmpty(extent)) {
        this.panIntoFeature(extent, fitOptions);
      }
    }
    this.selectStyleLayer.changed();
    window.eoxMapGlobe?.highlightEntitiesById(this.eoxMap, this.selectLayer);
  }

  /**
   * Removes the selection interaction and associated layers from the map.
   */
  remove() {
    unByKey(this.subscriptionKeys);
    this.subscriptionKeys = [];
    this.pointerLeaveTarget?.removeEventListener(
      "pointerleave",
      this.pointerLeaveListener,
    );
    this.pointerLeaveTarget = undefined;
    this.eoxMap.map.un(this.options.condition || "click", this.listener);
    if (
      this.selectLayer instanceof VectorLayer ||
      this.selectLayer instanceof VectorTile
    ) {
      this.selectStyleLayer.setMap(null);
      delete this.eoxMap.selectInteractions[this.options.id];
      this.selectLayer.un("change:source", this.changeSourceListener);
      this.eoxMap.map.un("pointermove", this.pointerMoveListener);
      window.eoxMapGlobe?.highlightEntitiesById(this.eoxMap, this.selectLayer);
    }
  }

  /**
   * Retrieves the ID of the given feature.
   * @param {Feature | RenderFeature} feature - The feature whose ID is to be retrieved.
   * @returns {string | number} - The ID of the feature.
   * @throws Will throw an error if no valid ID is found.
   */
  getId(feature) {
    if (this.options.idProperty) {
      return feature.get(this.options.idProperty);
    }
    if (feature.getId() !== undefined) {
      return feature.getId();
    }
    if (feature.get("id") !== undefined) {
      return feature.get("id");
    }
    // if no id can be found, try to get the ol uid from openlayers
    if (getUid(feature) !== undefined) {
      return getUid(feature);
    }
    throw Error(
      "No feature id found. Please provide which feature property should be taken instead using idProperty.",
    );
  }
}

/**
 * Adds a `select` interaction to the map.
 *
 * @param {EOxMap} EOxMap - Instance of EOxMap class.
 * @param {SelectLayer} selectLayer - Layer to be selected.
 * @param {SelectOptions | DrawOptions} options - Options for the select interaction.
 * @returns {EOxSelectInteraction} - The created selection interaction instance.
 *
 * @throws Will throw an error if an interaction with the specified ID already exists.
 */
export function addSelect(EOxMap, selectLayer, options) {
  if (EOxMap.interactions[options.id]) {
    throw Error(`Interaction with id: ${options.id} already exists.`);
  }
  EOxMap.selectInteractions[options.id] = new EOxSelectInteraction(
    EOxMap,
    selectLayer,
    // @ts-expect-error - Argument of type 'DrawOptions | SelectOptions' is not assignable to parameter of type 'SelectOptions'
    options,
  );

  return EOxMap.selectInteractions[options.id];
}
