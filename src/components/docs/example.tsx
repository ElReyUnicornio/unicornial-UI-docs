import type { ReactNode } from "react";
import type { Language } from "../../types/code";
import CodeBlock from "../atoms/codeBlock";
import PreviewBox from "./previewBox";
import { slugify } from "../../utils/slugify";

type ExampleProps = {
  title: string;
  description?: string;
  code: string;
  language?: Language;
  /** Shows the preview in both looks. Off when it looks the same in both. */
  comparable?: boolean;
  /** Live preview for a `themeVariant`; without it only the code is shown. */
  children?: (look?: string) => ReactNode;
};

export default function Example({
  title,
  description,
  code,
  language,
  comparable = true,
  children,
}: ExampleProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div>
        <h3 id={`example-${slugify(title)}`} data-toc="3" tabIndex={-1} className="scroll-mt-4 font-semibold">
          {title}
        </h3>
        {description && <p className="text-sm opacity-70">{description}</p>}
      </div>
      {children &&
        (comparable ? (
          <div className="grid gap-4 grid-cols-1 xl:grid-cols-2">
            <PreviewBox label="default">{children(undefined)}</PreviewBox>
            <PreviewBox look="glass" label="glass">
              {children("glass")}
            </PreviewBox>
          </div>
        ) : (
          <PreviewBox look="glass">{children("glass")}</PreviewBox>
        ))}
      <CodeBlock label={`${title} code`} language={language}>
        {code}
      </CodeBlock>
    </div>
  );
}
