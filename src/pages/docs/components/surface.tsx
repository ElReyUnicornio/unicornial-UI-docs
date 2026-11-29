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
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "...", type: "div attributes", description: "Everything a native <div> accepts." },
          ],
        },
      ]}
    />
  );
}
