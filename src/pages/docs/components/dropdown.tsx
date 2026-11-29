import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import DropdownDemo from "../../../components/docs/demos/dropdownDemo";
import Playground from "../../../components/playground/playground";

export default function DropdownPage() {
  return (
    <ComponentDoc
      name="Dropdown"
      importCode={`import { Dropdown } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          previewHeight={460}
          component={DropdownDemo}
          name="Dropdown"
          controls={{
            position: { type: "select", options: ["top", "bottom", "left", "right"] },
            align: { type: "select", options: ["start", "center", "end"] },
            matchWidth: { type: "boolean" },
          }}
          defaults={{ position: "bottom", align: "start" }}
          code={({ position, align, matchWidth, themeVariant }) =>
            `const anchor = useRef<HTMLButtonElement>(null);
const [open, setOpen] = useState(false);

<Button ref={anchor} onClick={() => setOpen(!open)}>Options</Button>
<Dropdown
  anchorRef={anchor}
  open={open}
  onClose={() => setOpen(false)}
  position="${position}"
  align="${align}"${matchWidth ? "\n  matchWidth" : ""}${themeVariant ? `\n  themeVariant="${themeVariant}"` : ""}
>
  Panel content
</Dropdown>`
          }
        />
      }
      examples={
        <Example
          title="Anchored panel"
          description="You control open."
          code={`const anchor = useRef<HTMLButtonElement>(null);
const [open, setOpen] = useState(false);

<Button ref={anchor} onClick={() => setOpen(!open)}>Options</Button>
<Dropdown anchorRef={anchor} open={open} onClose={() => setOpen(false)}>
  Panel content
</Dropdown>`}
        >
          {(look) => (
            <>
              <DropdownDemo themeVariant={look} />
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "anchorRef", type: "RefObject<HTMLElement | null>", description: "The trigger.", required: true },
            { name: "open", type: "boolean", description: "Whether it shows.", required: true },
            { name: "onClose", type: "() => void", description: "Runs on Escape and on clicks outside." },
            { name: "position", type: "\"top\" | \"bottom\" | \"left\" | \"right\"", description: "Preferred side; it flips if there is no room.", default: "\"bottom\"" },
            { name: "align", type: "\"start\" | \"center\" | \"end\"", description: "Alignment against the trigger.", default: "\"start\"" },
            { name: "matchWidth", type: "boolean", description: "At least as wide as the trigger.", default: "false" },
            { name: "children", type: "ReactNode", description: "Panel content." },
          ],
        },
      ]}
    />
  );
}
