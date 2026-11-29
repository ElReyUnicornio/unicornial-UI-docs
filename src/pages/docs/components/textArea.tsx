import { TextArea } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

export default function TextAreaPage() {
  return (
    <ComponentDoc
      name="TextArea"
      importCode={`import { TextArea } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { variant: "default", rows: 4 } }}
          component={TextArea}
          name="TextArea"
          previewWidth={320}
          controls={{
            variant: { type: "select", options: ["default", "filled", "underline"] },
            label: { type: "text" },
            placeholder: { type: "text" },
            rows: { type: "number", min: 2, max: 10 },
            disabled: { type: "boolean" },
          }}
          defaults={{ variant: "default", label: "Notes", rows: 3 }}
        />
      }
      examples={
        <Example title="Basic" code={`<TextArea label="Notes" rows={4} />`}>
          {(look) => (
            <>
              <TextArea themeVariant={look} id={`notes-${look ?? "default"}`} label="Notes" rows={4} />
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "label", type: "string", description: "Visible label above the field." },
            { name: "variant", type: "\"default\" | \"filled\" | \"underline\"", description: "Visual style of the field.", default: "\"default\"" },
            { name: "rows", type: "number", description: "Visible lines.", default: "4" },
            { name: "...", type: "textarea attributes", description: "Everything a native <textarea> accepts." },
          ],
        },
      ]}
    />
  );
}
