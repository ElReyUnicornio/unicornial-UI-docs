import { Input } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import WithState from "../../../components/docs/withState";
import Playground from "../../../components/playground/playground";

const variants = ["default", "filled", "underline"] as const;

export default function InputPage() {
  return (
    <ComponentDoc
      name="Input"
      importCode={`import { Input } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { variant: "default" } }}
          component={Input}
          name="Input"
          previewWidth={320}
          controls={{
            variant: { type: "select", options: variants },
            label: { type: "text" },
            placeholder: { type: "text" },
            disabled: { type: "boolean" },
          }}
          defaults={{ variant: "default", label: "Email", placeholder: "you@example.com" }}
        />
      }
      examples={
        <>
          <Example
            title="Controlled"
            description="Input uses the normal DOM event."
            code={`const [name, setName] = useState("");

<Input label="Name" value={name} onChange={(event) => setName(event.target.value)} />`}
          >
            {(look) => (
              <>
                <WithState initial="">
                  {(name, setName) => (
                    <>
                      <Input
                        themeVariant={look}
                        id={`name-${look ?? "default"}`}
                        label="Name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                      />
                      <p className="text-sm opacity-70">Value: {name}</p>
                    </>
                  )}
                </WithState>
              </>
            )}
          </Example>
          <Example
            title="Variants"
            code={`<Input variant="default" label="default" />
<Input variant="filled" label="filled" />
<Input variant="underline" label="underline" />`}
          >
            {(look) => (
              <>
                {variants.map((variant) => (
                  <Input
                    key={variant}
                    themeVariant={look}
                    id={`${variant}-${look ?? "default"}`}
                    variant={variant}
                    label={variant}
                  />
                ))}
              </>
            )}
          </Example>
        </>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "label", type: "string", description: "Visible label above the field." },
            { name: "variant", type: "\"default\" | \"filled\" | \"underline\"", description: "Visual style of the field.", default: "\"default\"" },
            { name: "endAdornment", type: "ReactNode", description: "Content inside the field, on the right, such as an icon button." },
            { name: "...", type: "input attributes", description: "Everything a native <input> accepts." },
          ],
        },
      ]}
    />
  );
}
