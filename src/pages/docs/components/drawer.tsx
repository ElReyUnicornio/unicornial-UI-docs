import { Button, Drawer } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import DrawerTrigger from "../../../components/docs/demos/drawerTrigger";
import WithState from "../../../components/docs/withState";
import Playground from "../../../components/playground/playground";

export default function DrawerPage() {
  return (
    <ComponentDoc
      name="Drawer"
      importCode={`import { Drawer, showDrawer } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={DrawerTrigger}
          name="showDrawer"
          controls={{
            side: { type: "select", options: ["left", "right", "top", "bottom"] },
            title: { type: "text" },
            content: { type: "text" },
          }}
          defaults={{ side: "right", title: "Details", content: "This drawer was created with showDrawer()." }}
          code={({ side, title, content, themeVariant }) =>
            `showDrawer(
  ${JSON.stringify(title)},
  <p>{${JSON.stringify(content)}}</p>,
  undefined,
  ${JSON.stringify(themeVariant)},
  "${side}"
);`
          }
        />
      }
      examples={
        <Example
          title="As a component"
          code={`const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open</Button>
{open && (
  <Drawer title="Title" side="left" onClose={() => setOpen(false)}>
    Content
  </Drawer>
)}`}
        >
          {(look) => (
            <>
              <WithState initial={false}>
                {(open, setOpen) => (
                  <>
                    <div>
                      <Button type="button" themeVariant={look} onClick={() => setOpen(true)}>
                        Open
                      </Button>
                    </div>
                    {open && (
                      <Drawer title="Title" side="left" themeVariant={look} onClose={() => setOpen(false)}>
                        Content
                      </Drawer>
                    )}
                  </>
                )}
              </WithState>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Drawer props",
          rows: [
            { name: "title", type: "ReactNode", description: "Heading of the panel." },
            { name: "side", type: "\"top\" | \"bottom\" | \"left\" | \"right\"", description: "Edge it opens from.", default: "\"right\"" },
            { name: "onClose", type: "() => void", description: "Runs on the close button, Escape or a click outside." },
            { name: "children", type: "ReactNode", description: "Body of the panel." },
          ],
        },
        {
          title: "Functions",
          rows: [
            { name: "showDrawer", type: "(title, content, onClose?, themeVariant?, side?) => Instance", description: "Opens a drawer from anywhere." },
          ],
        },
      ]}
    />
  );
}
