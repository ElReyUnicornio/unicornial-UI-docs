import { Slider } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

export default function SliderPage() {
  return (
    <ComponentDoc
      name="Slider"
      importCode={`import { Slider } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { step: 1 }, rename: { value: "defaultValue" } }}
          component={Slider}
          name="Slider"
          previewWidth={320}
          controls={{
            value: { type: "number", min: 0, max: 100, step: 5 },
            step: { type: "number", min: 1, max: 25 },
            label: { type: "text" },
            showValue: { type: "boolean" },
            disabled: { type: "boolean" },
          }}
          defaults={{ value: 30, step: 1, label: "Volume", showValue: true }}
          render={(props, setProp) => (
            <Slider {...props} onChange={(value) => setProp("value", value)} />
          )}
        />
      }
      examples={
        <>
          <Example title="With value" code={`<Slider label="Volume" showValue defaultValue={30} />`}>
            {(look) => (
              <>
                <Slider themeVariant={look} label="Volume" showValue defaultValue={30} />
              </>
            )}
          </Example>
          <Example
            title="Custom format"
            code={`<Slider label="Price" showValue defaultValue={50} max={200}
  formatValue={(value) => \`$\${value}\`} />`}
          >
            {(look) => (
              <>
                <Slider
                  themeVariant={look}
                  label="Price"
                  showValue
                  defaultValue={50}
                  max={200}
                  formatValue={(value) => `$${value}`}
                />
              </>
            )}
          </Example>
        </>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "value", type: "number", description: "Position, when you control it." },
            { name: "defaultValue", type: "number", description: "Initial position." },
            { name: "onChange", type: "(value: number) => void", description: "Receives the new number." },
            { name: "min", type: "number", description: "Lowest value.", default: "0" },
            { name: "max", type: "number", description: "Highest value.", default: "100" },
            { name: "step", type: "number", description: "Increment.", default: "1" },
            { name: "showValue", type: "boolean", description: "Shows the value next to the label." },
            { name: "formatValue", type: "(value: number) => ReactNode", description: "Formats the shown value." },
            { name: "trackBackground", type: "string", description: "Replaces the track background and hides the filled part." },
            { name: "label", type: "string", description: "Visible label above the field." },
            { name: "name", type: "string", description: "Form name." },
            { name: "disabled", type: "boolean", description: "Blocks interaction." },
          ],
        },
      ]}
    />
  );
}
