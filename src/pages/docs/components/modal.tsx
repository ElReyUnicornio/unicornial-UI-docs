import { Button, Modal } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import ModalTrigger from "../../../components/docs/demos/modalTrigger";
import WithState from "../../../components/docs/withState";
import Playground from "../../../components/playground/playground";

export default function ModalPage() {
  return (
    <ComponentDoc
      name="Modal"
      importCode={`import { Modal, showModal } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={ModalTrigger}
          name="showModal"
          controls={{ title: { type: "text" }, content: { type: "text" } }}
          defaults={{ title: "Hello", content: "This modal was created with showModal()." }}
          code={({ title, content, themeVariant }) =>
            `showModal(
  ${JSON.stringify(title)},
  <p>{${JSON.stringify(content)}}</p>${themeVariant ? `,\n  undefined,\n  "${themeVariant}"` : ""}
);`
          }
        />
      }
      examples={
        <Example
          title="As a component"
          description="Render it yourself when your state decides if it is open."
          code={`const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open</Button>
{open && (
  <Modal title="Title" onClose={() => setOpen(false)}>
    Content
  </Modal>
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
                      <Modal title="Title" themeVariant={look} onClose={() => setOpen(false)}>
                        Content
                      </Modal>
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
          title: "Modal props",
          rows: [
            { name: "title", type: "ReactNode", description: "Heading of the dialog." },
            { name: "onClose", type: "() => void", description: "Runs on the close button, Escape or a click outside." },
            { name: "children", type: "ReactNode", description: "Body of the dialog." },
            { name: "className", type: "string", description: "Add \"solid\" for a flat, almost opaque dialog in the glass look. To open one from code, use instantiate." },
          ],
        },
        {
          title: "Functions",
          rows: [
            { name: "showModal", type: "(title, content, onClose?, themeVariant?) => Instance", description: "Opens a modal from anywhere. onClose and content can be passed in either order." },
            { name: "instantiate", type: "(content) => Instance", description: "Renders your own dialog in the portal. content can be a function of { close, update, id }." },
          ],
        },
      ]}
    />
  );
}
