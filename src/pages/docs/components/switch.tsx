import { Switch } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import WithState from "../../../components/docs/withState";
import Playground from "../../../components/playground/playground";

export default function SwitchPage() {
  return (
    <ComponentDoc
      name="Switch"
      importCode={`import { Switch } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ rename: { checked: "defaultChecked" } }}
          component={Switch}
          name="Switch"
          controls={{
            checked: { type: "boolean" },
            label: { type: "text" },
            disabled: { type: "boolean" },
          }}
          defaults={{ checked: true, label: "Notifications" }}
          render={(props, setProp) => (
            <Switch {...props} onChange={(checked) => setProp("checked", checked)} />
          )}
        />
      }
      examples={
        <>
          <Example
            title="Controlled"
            description="onChange receives the new value, not the event."
            code={`const [on, setOn] = useState(false);

<Switch label="Notifications" checked={on} onChange={setOn} />`}
          >
            {(look) => (
              <>
                <WithState initial={false}>
                  {(on, setOn) => (
                    <Switch themeVariant={look} label="Notifications" checked={on} onChange={setOn} />
                  )}
                </WithState>
              </>
            )}
          </Example>
          <Example
            title="Uncontrolled and disabled"
            code={`<Switch label="Auto save" defaultChecked />
<Switch label="Disabled" disabled />`}
          >
            {(look) => (
              <>
                <Switch themeVariant={look} label="Auto save" defaultChecked />
                <Switch themeVariant={look} label="Disabled" disabled />
              </>
            )}
          </Example>
        </>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "checked", type: "boolean", description: "State, when you control it." },
            { name: "defaultChecked", type: "boolean", description: "Initial state when uncontrolled.", default: "false" },
            { name: "onChange", type: "(checked: boolean) => void", description: "Receives the new state, not the event." },
            { name: "label", type: "ReactNode", description: "Text next to the switch." },
            { name: "name", type: "string", description: "Adds a hidden input for forms." },
            { name: "disabled", type: "boolean", description: "Blocks interaction." },
          ],
        },
      ]}
    />
  );
}
