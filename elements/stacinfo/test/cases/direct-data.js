/**
 * Tests whether STACInfo supports passing a STAC record object directly
 * via `data` (or `for` as an object) without calling fetch().
 */
const DirectDataTest = () => {
  const fetchSpy = cy.spy();
  cy.intercept("/collection*", () => {
    fetchSpy();
  });

  const stacRecord = {
    type: "Collection",
    id: "direct-collection",
    title: "Direct STAC Collection",
    description: "<button>should not render</button>Direct description",
    links: [
      {
        rel: "example",
        href: "https://example.com/direct",
        title: "Direct Link",
      },
    ],
  };

  cy.mount(`<eox-stacinfo></eox-stacinfo>`).as("eox-stacinfo");

  const loadedSpy = cy.spy();
  cy.get("eox-stacinfo").then(($el) => {
    $el[0].addEventListener("loaded", loadedSpy);
    // @ts-expect-error TODO
    $el[0].header = ["title"];
    // @ts-expect-error TODO
    $el[0].body = ["description"];
    // @ts-expect-error TODO
    $el[0].featured = ["links"];
    // @ts-expect-error TODO
    $el[0].data = stacRecord;
  });

  cy.wrap(loadedSpy).should("have.been.calledOnce");
  cy.wrap(fetchSpy).should("not.have.been.called");

  cy.get("eox-stacinfo")
    .shadow()
    .within(() => {
      cy.get("header").should("contain.text", "Direct STAC Collection");
      cy.get("#body eox-stacinfo-shadow")
        .shadow()
        .within(() => {
          cy.get("button").should("not.exist");
          cy.get("p").should("contain.text", "Direct description");
        });
      cy.get("#featured .button-container").should("have.length", 1);
    });

  // Also test passing a STAC record object directly via `for`
  cy.get("eox-stacinfo").then(($el) => {
    // @ts-expect-error TODO
    $el[0].data = null;
    // @ts-expect-error TODO
    $el[0].for = {
      type: "Collection",
      id: "for-object-collection",
      title: "Object via For",
    };
  });

  cy.wrap(loadedSpy).should("have.been.calledTwice");
  cy.wrap(fetchSpy).should("not.have.been.called");

  cy.get("eox-stacinfo")
    .shadow()
    .within(() => {
      cy.get("header").should("contain.text", "Object via For");
    });

  // Also test passing a stringified JSON record via the `data` HTML attribute
  cy.get("eox-stacinfo").then(($el) => {
    $el[0].setAttribute(
      "data",
      JSON.stringify({
        type: "Collection",
        id: "attr-collection",
        title: "Stringified Attribute Collection",
      }),
    );
  });

  cy.wrap(loadedSpy).should("have.been.calledThrice");
  cy.wrap(fetchSpy).should("not.have.been.called");

  cy.get("eox-stacinfo")
    .shadow()
    .within(() => {
      cy.get("header").should(
        "contain.text",
        "Stringified Attribute Collection",
      );
    });
};

export default DirectDataTest;
