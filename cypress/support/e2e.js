import failOnConsoleError from "cypress-fail-on-console-error";

failOnConsoleError({
  ignoreConsoleMessages: [/AggregateError: Request failed[\s\S]*fromSource/],
});
