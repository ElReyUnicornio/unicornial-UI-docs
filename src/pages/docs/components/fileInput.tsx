import { FileInput } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

export default function FileInputPage() {
  return (
    <ComponentDoc
      name="FileInput"
      importCode={`import { FileInput } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={FileInput}
          name="FileInput"
          previewWidth={320}
          controls={{
            label: { type: "text" },
            buttonText: { type: "text" },
            placeholder: { type: "text" },
            multiple: { type: "boolean" },
            disabled: { type: "boolean" },
          }}
          defaults={{ label: "Document" }}
        />
      }
      examples={
        <Example
          title="Several files"
          code={`<FileInput label="Documents" accept=".pdf" multiple
  onChange={(files) => console.log(files)} />`}
        >
          {(look) => (
            <>
              <FileInput themeVariant={look} label="Documents" accept=".pdf" multiple />
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "onChange", type: "(files: File[]) => void", description: "Receives the chosen files." },
            { name: "accept", type: "string", description: "Allowed types, as in the native input." },
            { name: "multiple", type: "boolean", description: "Allows several files." },
            { name: "buttonText", type: "string", description: "Text of the button.", default: "\"Choose file\"" },
            { name: "placeholder", type: "string", description: "Shown while nothing is chosen.", default: "\"No file chosen\"" },
            { name: "label", type: "string", description: "Visible label above the field." },
            { name: "variant", type: "\"default\" | \"filled\" | \"underline\"", description: "Visual style of the field.", default: "\"default\"" },
            { name: "name, id", type: "string", description: "Form name and element id." },
            { name: "disabled", type: "boolean", description: "Blocks interaction." },
          ],
        },
      ]}
    />
  );
}
