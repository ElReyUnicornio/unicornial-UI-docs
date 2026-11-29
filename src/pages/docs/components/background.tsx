import { Background } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";
import { toJsx } from "../../../utils/toJsx";

// the pattern is a fixed layer; a transform keeps it inside the box
const boxed = { transform: "translateZ(0)" };
const boxClass = "h-40 shrink-0 items-center justify-center rounded-md border border-border text-sm";

export default function BackgroundPage() {
  return (
    <ComponentDoc
      name="Background"
      themed={false}
      importCode={`import { Background } from "unicornial-ui";`}
      playground={
        <Playground
          component={Background}
          name="Background"
          previewWidth={360}
          controls={{
            variant: {
              type: "select",
              options: ["dots-grid", "dots-isometric", "grid", "diamond", "grid-45", "lines"],
            },
            mask: { type: "select", options: ["none", "fade-in", "fade-out"] },
            size: { type: "number", min: 8, max: 60, step: 4 },
          }}
          defaults={{ variant: "grid", mask: "none", size: 20, color: "#88888855" }}
          render={(props) => (
            <Background {...props} className={boxClass} style={boxed}>
              Content
            </Background>
          )}
          code={(props) => toJsx("Background", { ...props, children: "Content" })}
        />
      }
      examples={
        <Example
          title="Inside a box"
          code={`// The pattern is a fixed layer behind the content. A transform on the
// component keeps it inside the box instead of behind the page.
<Background variant="dots-grid" size={20} color="#88888855"
  style={{ transform: "translateZ(0)" }}>
  Content
</Background>`}
          comparable={false}
        >
          {() => (
            <>
              <Background variant="dots-grid" size={20} color="#88888855" mask="none" className={boxClass} style={boxed}>
                Content
              </Background>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "variant", type: "\"dots-grid\" | \"dots-isometric\" | \"grid\" | \"diamond\" | \"grid-45\" | \"lines\"", description: "Pattern.", default: "\"dots-grid\"" },
            { name: "mask", type: "\"fade-in\" | \"fade-out\" | \"none\"", description: "Fades part of the pattern.", default: "\"none\"" },
            { name: "color", type: "string", description: "Defaults to the primary color at 25% opacity." },
            { name: "size", type: "number", description: "Pattern spacing, in pixels.", default: "24" },
            { name: "...", type: "div attributes", description: "Everything a native <div> accepts." },
          ],
        },
      ]}
    />
  );
}
