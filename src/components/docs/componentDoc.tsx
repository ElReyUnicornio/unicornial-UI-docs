import { useContext, type ReactNode } from "react";
import { PlaygroundModeContext } from "../../context/playgroundMode";
import { Block, C } from "../../pages/docs/ui";
import CodeBlock from "../atoms/codeBlock";
import ApiTable from "./apiTable";
import type { ApiSection } from "../../types/docs";

type ComponentDocProps = {
  name: string;
  importCode: string;
  playground?: ReactNode;
  /** `Example` elements. */
  examples: ReactNode;
  api: ApiSection[];
  /** Whether the component accepts `themeVariant`. */
  themed?: boolean;
};

/** Layout shared by every component page: import, playground, examples and props. */
export default function ComponentDoc({
  name,
  importCode,
  playground,
  examples,
  api,
  themed = true,
}: ComponentDocProps) {
  // the preview frame shows nothing but the playground
  const { role } = useContext(PlaygroundModeContext);
  if (role === "frame") return playground;

  return (
    <>
      <CodeBlock compact label={`${name} import`}>{importCode}</CodeBlock>

      {playground && <Block title="Playground">{playground}</Block>}

      <Block title="Examples">
        <div className="flex flex-col gap-8">{examples}</div>
      </Block>

      <Block title="API reference">
        {api.map((section) => (
          <ApiTable key={section.title} {...section} />
        ))}
        {themed && (
          <p className="text-sm opacity-70">
            It also accepts <C>themeVariant</C>.
          </p>
        )}
      </Block>
    </>
  );
}
