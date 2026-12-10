import "@eox/map";
import "@eox/drawtools";
import "@eox/jsonform";
import { preserveSpatialViewport } from "./cases";

describe("Jsonform spatial viewport", () => {
  it("keeps a linked map's viewport when loading and updating spatial values", () =>
    preserveSpatialViewport());
});
