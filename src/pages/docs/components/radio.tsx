import { RadioGroup } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

const plans = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
];

export default function RadioPage() {
  return (
    <ComponentDoc
      name="Radio"
      importCode={`import { Radio, RadioGroup } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { orientation: "vertical" }, rename: { value: "defaultValue" } }}
          component={RadioGroup}
          name="RadioGroup"
          controls={{
            value: { type: "select", options: ["free", "pro", "team"] },
            orientation: { type: "select", options: ["horizontal", "vertical"] },
            label: { type: "text" },
            disabled: { type: "boolean" },
          }}
          defaults={{ options: plans, value: "free", orientation: "horizontal", label: "Plan" }}
          render={(props, setProp) => (
            <RadioGroup {...props} onChange={(value) => setProp("value", value)} />
          )}
        />
      }
      examples={
        <Example
          title="Group"
          code={`<RadioGroup
  label="Plan"
  defaultValue="free"
  options={[
    { value: "free", label: "Free" },
    { value: "pro", label: "Pro" },
    { value: "team", label: "Team", disabled: true },
  ]}
/>`}
        >
          {(look) => (
            <>
              <RadioGroup
                themeVariant={look}
                label="Plan"
                defaultValue="free"
                options={[plans[0], plans[1], { ...plans[2], disabled: true }]}
              />
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "RadioGroup",
          rows: [
            { name: "options", type: "RadioOption[]", description: "One radio per option: value, label and disabled.", required: true },
            { name: "value", type: "string", description: "Selected value, when you control it." },
            { name: "defaultValue", type: "string", description: "Initial value.", default: "\"\"" },
            { name: "onChange", type: "(value: string) => void", description: "Receives the picked value." },
            { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "Direction of the group.", default: "\"vertical\"" },
            { name: "label", type: "string", description: "Name of the group." },
            { name: "name", type: "string", description: "Form name." },
            { name: "disabled", type: "boolean", description: "Blocks interaction." },
          ],
        },
        {
          title: "Radio",
          rows: [
            { name: "value", type: "string", description: "Value of this radio.", required: true },
            { name: "label", type: "ReactNode", description: "Text next to it." },
            { name: "checked", type: "boolean", description: "Needed outside a RadioGroup." },
            { name: "onChange", type: "(value: string) => void", description: "Receives this radio's value." },
            { name: "name", type: "string", description: "Form name." },
            { name: "disabled", type: "boolean", description: "Blocks interaction." },
          ],
        },
      ]}
    />
  );
}
