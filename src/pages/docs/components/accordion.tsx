import { Accordion } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

export default function AccordionPage() {
  return (
    <ComponentDoc
      name="Accordion"
      importCode={`import { Accordion } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={Accordion}
          name="Accordion"
          previewWidth={360}
          controls={{ type: { type: "select", options: ["single", "multiple"] } }}
          defaults={{ type: "single" }}
          render={(props) => (
            // a new key closes the items when the type changes
            <Accordion key={props.type} {...props}>
              <Accordion.Item value="one" title="First">
                First content
              </Accordion.Item>
              <Accordion.Item value="two" title="Second">
                Second content
              </Accordion.Item>
            </Accordion>
          )}
          code={({ type, themeVariant }) =>
            `<Accordion type="${type}"${themeVariant ? ` themeVariant="${themeVariant}"` : ""}>
  <Accordion.Item value="one" title="First">
    First content
  </Accordion.Item>
  <Accordion.Item value="two" title="Second">
    Second content
  </Accordion.Item>
</Accordion>`
          }
        />
      }
      examples={
        <Example
          title="Open and disabled items"
          code={`<Accordion defaultValue={["one"]}>
  <Accordion.Item value="one" title="What is Unicornial UI?">
    A small, themeable React component library.
  </Accordion.Item>
  <Accordion.Item value="two" title="Disabled item" disabled>
    You can't see this.
  </Accordion.Item>
</Accordion>`}
        >
          {(look) => (
            <>
              <Accordion themeVariant={look} defaultValue={["one"]}>
                <Accordion.Item value="one" title="What is Unicornial UI?">
                  A small, themeable React component library.
                </Accordion.Item>
                <Accordion.Item value="two" title="Disabled item" disabled>
                  You can't see this.
                </Accordion.Item>
              </Accordion>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Accordion",
          rows: [
            { name: "type", type: "\"single\" | \"multiple\"", description: "Whether several items can be open.", default: "\"single\"" },
            { name: "value", type: "string[]", description: "Open items, when you control them." },
            { name: "defaultValue", type: "string[]", description: "Items open at first.", default: "[]" },
            { name: "onValueChange", type: "(value: string[]) => void", description: "Receives the open items." },
          ],
        },
        {
          title: "Accordion.Item",
          rows: [
            { name: "value", type: "string", description: "Identifies the item.", required: true },
            { name: "title", type: "ReactNode", description: "Header of the item.", required: true },
            { name: "disabled", type: "boolean", description: "Can't be opened." },
          ],
        },
      ]}
    />
  );
}
