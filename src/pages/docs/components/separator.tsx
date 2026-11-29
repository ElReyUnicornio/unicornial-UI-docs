import { Separator } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

export default function SeparatorPage() {
  return (
    <ComponentDoc
      name="Separator"
      importCode={`import { Separator } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { variant: "line", thickness: 1, spacing: 16 } }}
          component={Separator}
          name="Separator"
          previewWidth={300}
          controls={{
            variant: { type: "select", options: ["line", "point"] },
            thickness: { type: "number", min: 1, max: 10 },
            spacing: { type: "number", min: 0, max: 40, step: 4 },
          }}
          defaults={{ variant: "line", thickness: 1, spacing: 8 }}
        />
      }
      examples={
        <Example
          title="Between content"
          code={`<p>Above</p>
<Separator />
<p>Below</p>`}
        >
          {(look) => (
            <>
              <p className="text-sm">Above</p>
              <Separator themeVariant={look} />
              <p className="text-sm">Below</p>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "variant", type: "\"line\" | \"point\"", description: "A line or a dot.", default: "\"line\"" },
            { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "Direction.", default: "\"horizontal\"" },
            { name: "color", type: "string", description: "Defaults to the theme's border color." },
            { name: "thickness", type: "number", description: "Pixels.", default: "1" },
            { name: "spacing", type: "number", description: "Space around it, in pixels.", default: "16" },
          ],
        },
      ]}
    />
  );
}
