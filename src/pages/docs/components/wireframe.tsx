import { Wireframe } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";

export default function WireframePage() {
  return (
    <ComponentDoc
      name="Wireframe"
      importCode={`import { Wireframe } from "unicornial-ui";`}
      examples={
        <Example
          title="Sketch a form"
          description="Placeholders are hidden from screen readers."
          code={`<Wireframe>
  <Wireframe.Block shape="text" width="40%" />
  <Wireframe.Block />
  <Wireframe.Row>
    <Wireframe.Block shape="pill" tone="fill" width={88} />
    <Wireframe.Block shape="pill" width={72} />
  </Wireframe.Row>
</Wireframe>`}
        >
          {(look) => (
            <>
              <Wireframe themeVariant={look}>
                <Wireframe.Block shape="text" width="40%" />
                <Wireframe.Block />
                <Wireframe.Row>
                  <Wireframe.Block shape="pill" tone="fill" width={88} />
                  <Wireframe.Block shape="pill" width={72} />
                </Wireframe.Row>
              </Wireframe>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Wireframe.Block",
          rows: [
            { name: "shape", type: "\"text\" | \"box\" | \"pill\"", description: "Bar, card or chip.", default: "\"box\"" },
            { name: "tone", type: "\"outline\" | \"fill\"", description: "Dashed or solid. Text bars default to fill.", default: "\"outline\"" },
            { name: "width", type: "number | string", description: "A number is pixels.", default: "\"100%\"" },
            { name: "height", type: "number | string", description: "Defaults to 10, 40 or 36 pixels by shape." },
          ],
        },
        {
          title: "Wireframe.Row",
          rows: [
            { name: "children", type: "ReactNode", description: "Blocks placed side by side." },
          ],
        },
      ]}
    />
  );
}
