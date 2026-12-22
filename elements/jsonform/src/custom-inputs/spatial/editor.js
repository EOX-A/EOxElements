import { AbstractEditor } from "@json-editor/json-editor/src/editor.js";
import {
  isBox,
  isMulti,
  isPoint,
  isPolygon,
  isSelection,
  isWKT,
  isGeoJSON,
  setAttributesAndProperties,
  isLine,
  valueToFeatureCollection,
} from "./utils";
// import "@eox/drawtools";

// Define a custom editor class extending AbstractEditor
export class SpatialEditor extends AbstractEditor {
  register() {
    super.register();
  }

  unregister() {
    super.unregister();
  }

  // Build the editor UI
  build() {
    const options = this.options;
    const description = this.schema.description;
    const theme = this.theme;
    const drawToolsOptions = this.schema?.options?.drawtools ?? {};
    const mapOptions = this.schema?.options?.map ?? {};

    if (this.schema?.options?.layout === "flex") {
      this.container.style.display = "flex";
      this.container.style.gap = "10px";
    }

    // Create label and description elements if not in compact mode
    if (!options.compact)
      this.header = this.label = theme.getFormInputLabel(
        this.getTitle(),
        this.isRequired(),
      );
    if (description)
      this.description = theme.getFormInputDescription(
        this.translateProperty(description),
      );
    if (options.infoText)
      this.infoButton = theme.getInfoButton(
        this.translateProperty(options.infoText),
      );

    const drawtoolsEl =
      /** @type {import("@eox/drawtools").EOxDrawTools & {disabled: boolean}} */ (
        document.createElement("eox-drawtools")
      );

    // Remove title slot when embedded in jsonform
    drawtoolsEl.innerHTML = `<div slot="drawtitle"></div>`;

    let drawType;
    switch (true) {
      case isPolygon(this.schema):
        drawType = "Polygon";
        break;
      case isBox(this.schema):
        drawType = "Box";
        break;
      case isPoint(this.schema):
        drawType = "Point";
        break;
      case isLine(this.schema):
        drawType = "LineString";
        break;
      default:
        drawType = "Box";
        break;
    }

    let format;
    switch (true) {
      case isWKT(this.schema):
        format = "wkt";
        break;
      case isGeoJSON(this.schema):
        format = "geojson";
        break;
      default:
        format = "feature";
        break;
    }

    const drawtoolsAttributes = {
      type: drawType,
      format,
    };

    if (!isSelection(this.schema)) {
      delete drawToolsOptions.layerId;
      delete drawToolsOptions["layer-id"];
    }
    if (isMulti(this.schema)) {
      drawtoolsAttributes["multiple-features"] = true;
      drawtoolsAttributes["showList"] =
        drawToolsOptions["show-list"] ?? drawToolsOptions["showList"] ?? true;
    }

    if (!("for" in drawToolsOptions) || !drawToolsOptions.for) {
      // We need to create a map
      const eoxmapEl = /**
       * @type import("@eox/map").EOxMap
       */ (document.createElement("eox-map"));
      const mapId = "map-" + this.formname.replace(/[^\w\s]/gi, "");
      let firstLoad = false;
      eoxmapEl.addEventListener("loadend", () => {
        const currentVal = this.value;

        if (!firstLoad && currentVal) {
          firstLoad = true;
          const dataProjection = this.schema?.options?.drawtools?.projection;
          if (isWKT(this.schema)) {
            if (typeof currentVal === "string" && currentVal.trim()) {
              drawtoolsEl.handleFeatureChange(currentVal, true, false, false, {
                ...(dataProjection ? { dataProjection } : {}),
              });
            }
          } else {
            const featureCollection = valueToFeatureCollection(
              currentVal,
              this.schema,
            );
            if (featureCollection.features.length > 0) {
              drawtoolsEl.handleFeatureChange(
                JSON.stringify(featureCollection),
                true,
                false,
                false,
                {
                  ...(dataProjection ? { dataProjection } : {}),
                },
              );
            }
          }
        }
      });
      eoxmapEl.layers = [{ type: "Tile", source: { type: "OSM" } }];

      setAttributesAndProperties(eoxmapEl, {
        id: mapId,
        style: "width: 100%; height: 300px;",
        projection: "EPSG:4326",
        ...mapOptions,
      });
      this.container.appendChild(eoxmapEl);
      drawtoolsEl.for = eoxmapEl;
    }
    setAttributesAndProperties(drawtoolsEl, {
      ...drawToolsOptions,
      ...drawtoolsAttributes,
    });
    const autoDraw = !(options.autoStartSelection === false);
    if (autoDraw) {
      drawtoolsEl.updateComplete.then(() => {
        drawtoolsEl.startDrawing();
      });
    }

    this.input = drawtoolsEl;
    this.input.id = this.formname;
    this.control = theme.getFormControl(
      this.label,
      this.input,
      this.description,
      this.infoButton,
    );

    if (this.schema.readOnly || this.schema.readonly) {
      this.disable(true);
      this.input.disabled = true;
    }

    const featureProperty = this.schema?.options?.featureProperty;

    /**
     * Ensures that features of length 1 are not returned as an array
     *
     * @param {import("ol/Feature").default|import("ol/Feature").default[]} features
     * @param {(feature:import("ol/Feature").default) => any} callback
     */
    const spreadFeatures = (features, callback) => {
      if (Array.isArray(features)) {
        if (!isMulti(this.schema) && features.length === 1) {
          return callback(features[0]);
        }
        return features.map(callback);
      } else {
        return callback(features);
      }
    };

    // Add event listener for change events on the draw tools
    this.input.addEventListener(
      "drawupdate",
      /** @type {EventListener} */ (
        /**
         * @param {CustomEvent<import("ol/Feature").default|import("ol/Feature").default[]>} e
         */
        (e) => {
          e.preventDefault();
          e.stopPropagation();
          switch (true) {
            case !e.detail: {
              this.value = null;
              break;
            }
            case isWKT(this.schema): {
              // returns the wkt string
              this.value = e.detail;
              break;
            }
            case isGeoJSON(this.schema): {
              const featureCollection =
                /** @type {import("ol/format/GeoJSON").GeoJSONFeatureCollection}*/ (
                  /**@type {unknown}*/ (e.detail)
                );
              if (isMulti(this.schema)) {
                this.value = featureCollection;
                break;
              }
              this.value = featureCollection.features?.[0] ?? null;
              break;
            }
            case isLine(this.schema): {
              this.value = spreadFeatures(e.detail, (feature) =>
                //@ts-expect-error  getCoordinates does not exist on Geometry
                feature.getGeometry().getCoordinates(),
              );
              break;
            }
            case isSelection(this.schema): {
              if (!Array.isArray(e.detail)) {
                this.value = null;
                break;
              }
              /** @param {import("ol/Feature").default} feature */
              const getProperty = (feature) =>
                featureProperty
                  ? (feature.get(featureProperty) ?? feature)
                  : feature;

              this.value = spreadFeatures(e.detail, getProperty);
              break;
            }
            case isBox(this.schema): {
              if (!Array.isArray(e.detail)) {
                this.value = null;
                break;
              }
              /** @param {import("ol/Feature").default} feature */
              const getExtent = (feature) => feature.getGeometry().getExtent();
              this.value = spreadFeatures(e.detail, getExtent);
              break;
            }
            case isPolygon(this.schema): {
              if (!Array.isArray(e.detail)) {
                this.value = null;
                break;
              }
              this.value = spreadFeatures(e.detail, (feature) => feature);
              break;
            }
            case isPoint(this.schema): {
              if (!Array.isArray(e.detail)) {
                this.value = null;
                break;
              }
              this.value = spreadFeatures(e.detail, (feature) =>
                //@ts-expect-error  getCoordinates does not exist on Geometry
                feature.getGeometry()?.getCoordinates(),
              );
              break;
            }
            default:
              break;
          }

          this.onChange(true);
          this.jsoneditor?.showValidationErrors();
        }
      ),
    );
    this.container.appendChild(this.control);
  }

  setValue(value, initial) {
    super.setValue(value, initial);
    if (!this.input) return;
    if (isSelection(this.schema)) {
      if (typeof this.input.selectFeatures === "function") {
        this.input.updateComplete.then(() => {
          this.input.selectFeatures(value, {
            featureProperty: this.schema?.options?.featureProperty,
          });
        });
      }
      return;
    }
    const dataProjection = this.schema?.options?.drawtools?.projection;
    const parseOptions = {
      fitView: !this.schema?.options?.drawtools?.for,
      ...(dataProjection ? { dataProjection } : {}),
    };
    if (isWKT(this.schema)) {
      if (typeof value === "string" && value.trim()) {
        this.input.updateComplete.then(() => {
          this.input.handleFeatureChange(
            value,
            true,
            false,
            false,
            parseOptions,
          );
        });
      }
      return;
    }
    if (value) {
      try {
        const featureCollection = valueToFeatureCollection(value, this.schema);
        if (featureCollection?.features?.length > 0) {
          this.input.updateComplete.then(() => {
            // An embedded preview can frame its geometry. A linked map owns
            // its viewport, so form hydration must not move it.
            this.input.handleFeatureChange(
              JSON.stringify(featureCollection),
              true,
              false,
              false,
              parseOptions,
            );
          });
        }
      } catch (err) {
        console.warn("[eox-jsonform] failed to parse spatial value:", err);
      }
    }
  }

  refreshValue() {
    if (this.input.currentlyDrawing) {
      this.input.updateComplete.then(() => {
        this.input.startDrawing();
      });
    }
    super.refreshValue();
  }

  showValidationErrors(errors) {
    if (
      !this.is_dirty &&
      this.previous_error_setting === this.jsoneditor.options.show_errors
    )
      return;

    this.previous_error_setting = this.jsoneditor.options.show_errors;

    const addMessage = (messages, error) => {
      if (error.path === this.path) {
        messages.push(error.message);
      }
      return messages;
    };
    const messages = errors.reduce(addMessage, []);

    if (messages.length) {
      this.theme.addInputError(this.input, `${messages.join(". ")}.`);
    } else {
      this.theme.removeInputError(this.input);
    }
  }

  // Destroy the editor and remove all associated elements
  destroy() {
    if (this.label && this.label.parentNode)
      this.label.parentNode.removeChild(this.label);
    if (this.description && this.description.parentNode)
      this.description.parentNode.removeChild(this.description);
    if (this.input && this.input.parentNode) {
      this.input.parentNode.removeChild(this.input);
      this.input.discardDrawing();
      this.input.remove();
    }
    super.destroy();
  }
}
