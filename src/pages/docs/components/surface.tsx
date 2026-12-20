import { Surface } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

export default function SurfacePage() {
  return (
    <ComponentDoc
      name="Surface"
      importCode={`import { Surface } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={Surface}
          name="Surface"
          previewWidth={300}
          controls={{ children: { type: "text" } }}
          defaults={{ children: "Surface is the library's card." }}
        />
      }
      examples={
        <>
          <Example
            title="Card"
            code={`<Surface>
  <h3>Title</h3>
  <p>Any content.</p>
</Surface>`}
          >
            {(look) => (
              <>
                <Surface themeVariant={look}>
                  <h4 className="font-semibold">Title</h4>
                  <p className="text-sm">Any content.</p>
                </Surface>
              </>
            )}
          </Example>
          <Example
            title="Solid glass panel"
            description={`In the glass look, className="solid" makes it flat and almost opaque. Nested surfaces stay translucent.`}
            comparable={false}
            code={`<Surface themeVariant="glass" className="solid">
  <h3>Title</h3>
  <Surface themeVariant="glass">Still translucent</Surface>
</Surface>`}
          >
            {(look) => (
              <Surface themeVariant={look} className="solid flex flex-col gap-3">
                <h4 className="font-semibold">Title</h4>
                <Surface themeVariant={look} className="text-sm">Still translucent</Surface>
              </Surface>
            )}
          </Example>
        </>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "className", type: "string", description: "Add \"solid\" for a flat, almost opaque panel in the glass look." },
            { name: "...", type: "div attributes", description: "Everything a native <div> accepts." },
          ],
        },
      ]}
    />
  );
}
