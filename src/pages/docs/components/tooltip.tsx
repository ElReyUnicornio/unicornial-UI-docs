import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import TooltipDemo from "../../../components/docs/demos/tooltipDemo";
import Playground from "../../../components/playground/playground";
import { Row } from "../ui";

const positions = ["top", "bottom", "left", "right"] as const;

export default function TooltipPage() {
  return (
    <ComponentDoc
      name="Tooltip"
      importCode={`import { Tooltip } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={TooltipDemo}
          name="Tooltip"
          controls={{
            position: { type: "select", options: positions },
            arrow: { type: "boolean" },
            text: { type: "text" },
          }}
          defaults={{ position: "top", arrow: true, text: "Hello there" }}
          code={({ position, arrow, text, themeVariant }) =>
            `const anchor = useRef<HTMLButtonElement>(null);
const [open, setOpen] = useState(false);

<Button ref={anchor} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
  onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
  Help
</Button>
<Tooltip
  anchorRef={anchor}
  open={open}
  position="${position}"${arrow ? "" : "\n  arrow={false}"}${themeVariant ? `\n  themeVariant="${themeVariant}"` : ""}
>
  {${JSON.stringify(text)}}
</Tooltip>`
          }
        />
      }
      examples={
        <Example
          title="Open on hover and focus"
          description="You control when it opens."
          code={`const anchor = useRef<HTMLButtonElement>(null);
const [open, setOpen] = useState(false);

<Button
  ref={anchor}
  onMouseEnter={() => setOpen(true)}
  onMouseLeave={() => setOpen(false)}
  onFocus={() => setOpen(true)}
  onBlur={() => setOpen(false)}
>
  Help
</Button>
<Tooltip anchorRef={anchor} open={open} position="top">
  Tooltip on the top
</Tooltip>`}
        >
          {(look) => (
            <>
              <Row>
                {positions.map((position) => (
                  <TooltipDemo key={position} position={position} themeVariant={look} />
                ))}
              </Row>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "anchorRef", type: "RefObject<HTMLElement | null>", description: "Element the tooltip points to.", required: true },
            { name: "children", type: "ReactNode", description: "Text of the tooltip." },
            { name: "open", type: "boolean", description: "Whether it shows. You decide when.", default: "true" },
            { name: "position", type: "\"top\" | \"bottom\" | \"left\" | \"right\"", description: "Preferred side; it flips if there is no room.", default: "\"top\"" },
            { name: "arrow", type: "boolean", description: "Shows the pointer.", default: "true" },
          ],
        },
      ]}
    />
  );
}
