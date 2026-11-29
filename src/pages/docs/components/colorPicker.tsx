import { ColorPicker } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import WithState from "../../../components/docs/withState";
import Playground from "../../../components/playground/playground";

export default function ColorPickerPage() {
  return (
    <ComponentDoc
      name="ColorPicker"
      importCode={`import { ColorPicker } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { format: "hex" }, rename: { value: "defaultValue" } }}
          previewHeight={580}
          component={ColorPicker}
          name="ColorPicker"
          previewWidth={280}
          controls={{
            format: { type: "select", options: ["hex", "rgb", "hsl", "oklch"] },
            label: { type: "text" },
            disabled: { type: "boolean" },
          }}
          defaults={{ value: "#7642ef", format: "hex", label: "Color" }}
          render={(props, setProp) => (
            <ColorPicker {...props} onChange={(value) => setProp("value", value)} />
          )}
        />
      }
      examples={
        <Example
          title="Controlled"
          description="The value is always #rrggbb."
          code={`const [color, setColor] = useState("#7642ef");

<ColorPicker label="Color" value={color} onChange={setColor} />`}
        >
          {(look) => (
            <>
              <WithState initial="#7642ef">
                {(color, setColor) => (
                  <ColorPicker themeVariant={look} label="Color" value={color} onChange={setColor} />
                )}
              </WithState>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "value", type: "string", description: "Color as #rrggbb, when you control it." },
            { name: "defaultValue", type: "string", description: "Initial color." },
            { name: "onChange", type: "(hex: string) => void", description: "Always receives #rrggbb." },
            { name: "format", type: "\"hex\" | \"rgb\" | \"hsl\" | \"oklch\"", description: "How the color code is displayed. It doesn't change the value.", default: "\"hex\"" },
            { name: "label", type: "string", description: "Visible label above the field." },
            { name: "variant", type: "\"default\" | \"filled\" | \"underline\"", description: "Visual style of the field.", default: "\"default\"" },
            { name: "name, id", type: "string", description: "Form name and element id." },
            { name: "disabled", type: "boolean", description: "Blocks interaction." },
          ],
        },
      ]}
    />
  );
}
