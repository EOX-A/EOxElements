import LayerGroup from "ol/layer/Group";
import TileGrid from "ol/tilegrid/TileGrid";
import { apply } from "ol-mapbox-style";

const WORLD_CRS84_EXTENT = [-180, -90, 180, 90];
const WORLD_CRS84_ORIGIN = [-180, 90];

class MapboxStyle extends LayerGroup {
  constructor(options = {}) {
    const { mapboxStyle, applyOptions, ...groupOptions } = options;

    super(groupOptions);

    if (mapboxStyle) {
      this.applyMapboxStyle(mapboxStyle, applyOptions);
    }
  }

  /**
   * Applies a Mapbox style to this layer group.
   * When targeting `EPSG:4326` (or `CRS:84` / `OGC:CRS84`), child tile sources
   * are automatically aligned to the 2x1 `WorldCRS84Quad` tile grid.
   *
   * @param {*} mapboxStyle mapbox style definition or URL
   * @param {Parameters<typeof import("ol-mapbox-style").apply>[2]} [applyOptions] ol-mapbox-style apply options
   * @returns {Promise<MapboxStyle>}
   */
  applyMapboxStyle(mapboxStyle, applyOptions) {
    const promise = apply(this, mapboxStyle, applyOptions);
    const proj = applyOptions?.projection;
    const projCode =
      typeof proj === "string" ? proj : /** @type {any} */ (proj)?.getCode?.();

    if (
      projCode === "EPSG:4326" ||
      projCode === "CRS:84" ||
      projCode === "OGC:CRS84"
    ) {
      return promise.then((group) => {
        this.getLayers().forEach((layer) => {
          const source = /** @type {any} */ (layer).getSource?.();
          if (!source?.getTileGrid) return;
          const existingTileGrid = source.getTileGrid();
          const rawTileSize = existingTileGrid?.getTileSize?.(0);
          const tileSize = Array.isArray(rawTileSize)
            ? rawTileSize[0]
            : rawTileSize || 512;
          const initialRes = 180 / tileSize;
          const resolutions =
            applyOptions?.resolutions ||
            Array.from({ length: 23 }, (_, z) => initialRes / 2 ** z);

          source.tileGrid = new TileGrid({
            extent: WORLD_CRS84_EXTENT,
            origin: WORLD_CRS84_ORIGIN,
            resolutions,
            tileSize,
          });
          source.tileGrids_ = {};
          layer.setMinResolution(0);
          layer.setMaxResolution(Infinity);
          source.refresh();
        });
        return /** @type {MapboxStyle} */ (group);
      });
    }

    return /** @type {Promise<MapboxStyle>} */ (promise);
  }
}

export default MapboxStyle;
