import "../src/main.js";
import {
  CreateListTest,
  CreateFeaturedTest,
  LoadStacinfoTest,
  NoHtmlRenderTest,
  htmlRenderTest,
  SinglePropertyTest,
  ItemProperties,
  FilterPropertiesTest,
  ClickLinkTest,
  UpdatedPropertyTest,
  DirectDataTest,
} from "./cases/index.js";
export const testBody =
  // @ts-expect-error TODO
  (json) => {
    cy.intercept("/collection*", {
      body: json,
    });
  };

describe("Stacinfo", () => {
  /**
   * Test case to check whether STAC is loaded or not
   */
  it("loads stacinfo", () => LoadStacinfoTest());

  /**
   * Test case to check whether list item for all the properties created or not
   */
  it("creates list items for all properties", () => CreateListTest());

  /**
   * Test case to check whether featured section is created for properties
   */
  it("creates featured sections for properties", () => CreateFeaturedTest());

  /**
   * Test case to check whether single property is whitelisted or not.
   */
  it("creates a single-property class if only one property is whitelisted", () =>
    SinglePropertyTest());

  /**
   * Test case to check whether STACInfo doesn't render HTML if not enabled
   */
  it("doesn't render HTML if not enabled", () => NoHtmlRenderTest());

  /**
   * Test case to check whether STACInfo render HTML if it's enabled
   */
  it("renders HTML if enabled", () => htmlRenderTest());

  /**
   * Test case to check whether top-level properties are parsed and formatted correctly
   */
  it("parses and formats top-level properties", () => ItemProperties());

  /**
   * Test case to check whether Filter objects in configuration arrays work correctly
   */
  it("applies filter objects in configuration", () => FilterPropertiesTest());

  /**
   * Test case to check whether click:link event is emitted on link clicks
   */
  it("emits click:link event on link clicks", () => ClickLinkTest());

  /**
   * Test case to check whether updated property is formatted as YYYY-MM-DD
   */
  it("formats updated property as YYYY-MM-DD", () => UpdatedPropertyTest());

  /**
   * Test case to check whether STAC record objects can be passed directly without fetching
   */
  it("loads a STAC record object directly without fetch", () =>
    DirectDataTest());
});
