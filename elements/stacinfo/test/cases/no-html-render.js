import { testBody } from "../general.cy.js";

/**
 * Tests whether STACInfo doesn't render HTML if not enabled
 */
const NoHtmlRenderTest = () => {
  testBody({
    type: "Collection",
    title: "<button>title button</button>",
    description: "<button>click me</button>",
    links: [
      {
        rel: "example",
        href: "https://example.com",
        title: "<button>link title</button>",
        description: "<button>link description</button>",
      },
    ],
  });

  cy.mount(
    `
      <eox-stacinfo
        for="/collection"
      ></eox-stacinfo>`,
  ).as("eox-stacinfo");

  cy.get("eox-stacinfo").then(($el) => {
    // @ts-expect-error TODO
    $el[0].header = ["title"];
    // @ts-expect-error TODO
    $el[0].body = ["description"];
    // @ts-expect-error TODO
    $el[0].featured = ["links"];
  });

  cy.get("eox-stacinfo")
    .shadow()
    .within(() => {
      cy.get("header button").should("not.exist");
      cy.get("#body eox-stacinfo-shadow")
        .shadow()
        .within(() => {
          cy.get("button").should("not.exist");
        });
      cy.get("#featured .button-container button").should("not.exist");
    });

  // Toggling allowHtml to true should re-parse and render HTML in description
  cy.get("eox-stacinfo").then(($el) => {
    // @ts-expect-error TODO
    $el[0].allowHtml = true;
  });

  cy.get("eox-stacinfo")
    .shadow()
    .within(() => {
      cy.get("#body eox-stacinfo-shadow")
        .shadow()
        .within(() => {
          cy.get("button").should("exist");
        });
    });
};

export default NoHtmlRenderTest;
