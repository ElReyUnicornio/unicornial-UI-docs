import { Cog, Home } from "flowbite-react-icons/outline";
import { Sidebar } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

export default function SidebarPage() {
  return (
    <ComponentDoc
      name="Sidebar"
      importCode={`import { Sidebar } from "unicornial-ui";
// the icons in these examples
import { Cog, Home } from "flowbite-react-icons/outline";`}
      playground={
        <Playground
          looks
          component={Sidebar}
          name="Sidebar"
          previewWidth={260}
          controls={{ collapsed: { type: "boolean" } }}
          defaults={{ collapsed: false }}
          render={(props, setProp) => (
            <div className="h-52">
              <Sidebar {...props} onCollapsedChange={(collapsed) => setProp("collapsed", collapsed)}>
                <Sidebar.Header title="Menu" />
                <Sidebar.Button icon={<Home width={18} height={18} aria-hidden="true" />} active>
                  Home
                </Sidebar.Button>
                <Sidebar.Button icon={<Cog width={18} height={18} aria-hidden="true" />}>Settings</Sidebar.Button>
              </Sidebar>
            </div>
          )}
          code={({ collapsed, themeVariant }) =>
            `const [collapsed, setCollapsed] = useState(${Boolean(collapsed)});

<Sidebar collapsed={collapsed} onCollapsedChange={setCollapsed}${themeVariant ? ` themeVariant="${themeVariant}"` : ""}>
  <Sidebar.Header title="Menu" />
  <Sidebar.Button icon={<Home />} active>Home</Sidebar.Button>
  <Sidebar.Button icon={<Cog />}>Settings</Sidebar.Button>
</Sidebar>`
          }
        />
      }
      examples={
        <Example
          title="Uncontrolled"
          description="It needs a parent with a height."
          code={`<div style={{ height: 220 }}>
  <Sidebar defaultCollapsed>
    <Sidebar.Header title="Menu" />
    <Sidebar.Button icon={<Home />}>Home</Sidebar.Button>
  </Sidebar>
</div>`}
        >
          {(look) => (
            <>
              <div style={{ height: 220 }}>
                <Sidebar themeVariant={look} defaultCollapsed>
                  <Sidebar.Header title="Menu" />
                  <Sidebar.Button icon={<Home width={18} height={18} aria-hidden="true" />}>Home</Sidebar.Button>
                </Sidebar>
              </div>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Sidebar",
          rows: [
            { name: "collapsed", type: "boolean", description: "State, when you control it." },
            { name: "defaultCollapsed", type: "boolean", description: "Starts collapsed.", default: "false" },
            { name: "onCollapsedChange", type: "(collapsed: boolean) => void", description: "Runs when the header button is used." },
          ],
        },
        {
          title: "Sidebar.Header",
          rows: [
            { name: "title", type: "ReactNode", description: "Name shown while expanded." },
            { name: "collapsible", type: "boolean", description: "Shows the collapse button.", default: "true" },
          ],
        },
        {
          title: "Sidebar.Button",
          rows: [
            { name: "icon", type: "ReactNode", description: "Shown even when collapsed." },
            { name: "active", type: "boolean", description: "Marks the current page.", default: "false" },
            { name: "...", type: "button attributes", description: "Everything a native <button> accepts." },
          ],
        },
      ]}
    />
  );
}
