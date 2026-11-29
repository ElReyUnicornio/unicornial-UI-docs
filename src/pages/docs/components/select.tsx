import { Select } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import WithState from "../../../components/docs/withState";
import Playground from "../../../components/playground/playground";

const countries = [
  { value: "mx", label: "Mexico" },
  { value: "es", label: "Spain" },
  { value: "ar", label: "Argentina" },
];

export default function SelectPage() {
  return (
    <ComponentDoc
      name="Select"
      importCode={`import { Select } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { variant: "default" }, rename: { value: "defaultValue" } }}
          previewHeight={460}
          component={Select}
          name="Select"
          previewWidth={280}
          controls={{
            variant: { type: "select", options: ["default", "filled", "underline"] },
            label: { type: "text" },
            placeholder: { type: "text" },
            disabled: { type: "boolean" },
          }}
          defaults={{ options: countries, variant: "default", label: "Country", placeholder: "Pick one" }}
          render={(props, setProp) => (
            <Select {...props} onChange={(value) => setProp("value", value)} />
          )}
        />
      }
      examples={
        <Example
          title="Controlled"
          description="onChange receives the value, not the event."
          code={`const [country, setCountry] = useState("");

<Select
  label="Country"
  value={country}
  onChange={setCountry}
  options={[
    { value: "mx", label: "Mexico" },
    { value: "es", label: "Spain" },
  ]}
/>`}
        >
          {(look) => (
            <>
              <WithState initial="">
                {(country, setCountry) => (
                  <Select
                    themeVariant={look}
                    label="Country"
                    value={country}
                    onChange={setCountry}
                    options={countries}
                  />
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
            { name: "options", type: "SelectOption[]", description: "The list to choose from.", required: true },
            { name: "value", type: "string", description: "Selected value, when you control it." },
            { name: "defaultValue", type: "string", description: "Initial value when uncontrolled.", default: "\"\"" },
            { name: "onChange", type: "(value: string) => void", description: "Receives the value, not the event." },
            { name: "placeholder", type: "string", description: "Shown while nothing is selected.", default: "\"Select...\"" },
            { name: "label", type: "string", description: "Visible label above the field." },
            { name: "aria-label", type: "string", description: "Accessible name when there is no visible label." },
            { name: "variant", type: "\"default\" | \"filled\" | \"underline\"", description: "Visual style of the field.", default: "\"default\"" },
            { name: "name, id", type: "string", description: "Form name and element id." },
            { name: "disabled", type: "boolean", description: "Blocks interaction." },
          ],
        },
        {
          title: "SelectOption",
          rows: [
            { name: "value", type: "string", description: "What onChange receives.", required: true },
            { name: "label", type: "ReactNode", description: "What the list shows.", required: true },
            { name: "disabled", type: "boolean", description: "Can't be picked." },
          ],
        },
      ]}
    />
  );
}
