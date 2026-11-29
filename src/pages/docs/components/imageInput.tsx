import { ImageInput } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

export default function ImageInputPage() {
  return (
    <ComponentDoc
      name="ImageInput"
      importCode={`import { ImageInput } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={ImageInput}
          name="ImageInput"
          previewWidth={320}
          controls={{ label: { type: "text" }, disabled: { type: "boolean" } }}
          defaults={{ label: "Avatar" }}
        />
      }
      examples={
        <Example
          title="Size limit"
          description="Drag and drop with a preview. This one accepts up to 1 MB."
          code={`<ImageInput label="Avatar" maxSize={1024 * 1024}
  onChange={(file) => console.log(file)} />`}
        >
          {(look) => (
            <>
              <ImageInput themeVariant={look} label="Avatar" maxSize={1024 * 1024} />
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "onChange", type: "(file: File | null) => void", description: "Receives the image, or null." },
            { name: "accept", type: "string", description: "Allowed types.", default: "\"image/*\"" },
            { name: "maxSize", type: "number", description: "Largest file, in bytes." },
            { name: "label", type: "string", description: "Visible label above the field." },
            { name: "name, id", type: "string", description: "Form name and element id." },
            { name: "disabled", type: "boolean", description: "Blocks interaction." },
          ],
        },
      ]}
    />
  );
}
