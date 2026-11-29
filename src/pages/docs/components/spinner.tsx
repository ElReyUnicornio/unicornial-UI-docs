import { Spinner } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

export default function SpinnerPage() {
  return (
    <ComponentDoc
      name="Spinner"
      importCode={`import { Spinner } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { variant: "default" }, rename: { value: "defaultValue" } }}
          component={Spinner}
          name="Spinner"
          previewWidth={220}
          controls={{
            value: { type: "number", min: 0, max: 10 },
            variant: { type: "select", options: ["default", "filled", "underline"] },
            label: { type: "text" },
            disabled: { type: "boolean" },
          }}
          defaults={{ value: 1, min: 0, max: 10, label: "Quantity", variant: "default" }}
          render={(props, setProp) => (
            <Spinner {...props} onChange={(value) => setProp("value", value)} />
          )}
        />
      }
      examples={
        <Example
          title="Limits and step"
          code={`<Spinner label="Quantity" min={0} max={10} step={2} defaultValue={2} />`}
        >
          {(look) => (
            <>
              <Spinner themeVariant={look} label="Quantity" min={0} max={10} step={2} defaultValue={2} />
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "value", type: "number", description: "Number, when you control it." },
            { name: "defaultValue", type: "number", description: "Initial number." },
            { name: "onChange", type: "(value: number) => void", description: "Receives the new number." },
            { name: "min", type: "number", description: "Lowest value.", default: "-Infinity" },
            { name: "max", type: "number", description: "Highest value.", default: "Infinity" },
            { name: "step", type: "number", description: "Amount each button adds or removes.", default: "1" },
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
