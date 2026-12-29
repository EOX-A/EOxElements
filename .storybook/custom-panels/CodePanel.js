import React, { useState } from "react";
import { useChannel, useGlobals, useStorybookApi } from "storybook/manager-api";
import {
  AddonPanel,
  TabsView,
  SyntaxHighlighter,
} from "storybook/internal/components";

export const CodePanel = (props) => {
  const api = useStorybookApi();

  const [globals, updateGlobals] = useGlobals();
  const selectedCodeLanguage = globals["code-language"];
  const onSelectTab = (id) => {
    updateGlobals({
      ["code-language"]: id,
    });
  };

  const storyData = api.getCurrentStoryData();

  const [codeSnippet, setSourceCode] = useState(
    () =>
      api.getChannel()?.last("storybook/docs/snippet-rendered")?.[0]?.source,
  );
  useChannel({
    ["storybook/docs/snippet-rendered"]: ({ source }) => {
      setSourceCode(source);
    },
  });

  if (!props.active || !storyData?.prepared || !codeSnippet) {
    return (
      <AddonPanel {...props}>
        <div style={{ padding: "20px" }}>Loading...</div>
      </AddonPanel>
    );
  }

  const snippet = (
    <SyntaxHighlighter
      language={selectedCodeLanguage === "react" ? "jsx" : "html"}
      copyable
      bordered
    >
      {codeSnippet}
    </SyntaxHighlighter>
  );

  return (
    <AddonPanel {...props}>
      <TabsView
        selected={selectedCodeLanguage || "vanilla"}
        onSelectionChange={onSelectTab}
        tabs={[
          { id: "vanilla", title: "Vanilla JS", children: snippet },
          { id: "react", title: "React", children: snippet },
          { id: "vue", title: "Vue", children: snippet },
          { id: "svelte", title: "Svelte", children: snippet },
        ]}
      />
    </AddonPanel>
  );
};
