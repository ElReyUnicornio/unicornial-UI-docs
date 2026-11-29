import { Tabs } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import WithState from "../../../components/docs/withState";
import Playground from "../../../components/playground/playground";
import { toJsx } from "../../../utils/toJsx";

const labels = ["Overview", "Activity", "Settings"];
const items = labels.map((label) => <Tabs.Item key={label}>{label}</Tabs.Item>);

export default function TabsPage() {
  return (
    <ComponentDoc
      name="Tabs"
      importCode={`import { Tabs } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={Tabs}
          name="Tabs"
          controls={{
            variant: { type: "select", options: ["underline", "pills"] },
            orientation: { type: "select", options: ["horizontal", "vertical"] },
          }}
          defaults={{ variant: "underline", orientation: "horizontal" }}
          render={(props) => <Tabs {...props}>{items}</Tabs>}
          code={(props) =>
            toJsx("Tabs", props).replace(
              / ?\/>$/,
              `>\n${labels.map((label) => `  <Tabs.Item>${label}</Tabs.Item>`).join("\n")}\n</Tabs>`,
            )
          }
        />
      }
      examples={
        <Example
          title="Show the selected panel"
          description="Tabs renders the tabs; you render the panel."
          code={`const [index, setIndex] = useState(0);

<Tabs variant="pills" onChange={setIndex}>
  <Tabs.Item>Overview</Tabs.Item>
  <Tabs.Item>Activity</Tabs.Item>
</Tabs>
<p>Selected: {index}</p>`}
        >
          {(look) => (
            <>
              <WithState initial={0}>
                {(index, setIndex) => (
                  <>
                    <Tabs variant="pills" themeVariant={look} onChange={setIndex}>
                      {items}
                    </Tabs>
                    <p className="text-sm opacity-70">Selected: {labels[index]}</p>
                  </>
                )}
              </WithState>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Tabs",
          rows: [
            { name: "variant", type: "\"underline\" | \"pills\"", description: "Style of the selected tab.", default: "\"underline\"" },
            { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "Direction of the list.", default: "\"horizontal\"" },
            { name: "onChange", type: "(index: number) => void", description: "Receives the selected index. You render the panel." },
            { name: "children", type: "Tabs.Item[]", description: "One item per tab." },
          ],
        },
      ]}
    />
  );
}
