import { Password } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

export default function PasswordPage() {
  return (
    <ComponentDoc
      name="Password"
      importCode={`import { Password } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { variant: "default" } }}
          component={Password}
          name="Password"
          previewWidth={320}
          controls={{
            variant: { type: "select", options: ["default", "filled", "underline"] },
            label: { type: "text" },
            placeholder: { type: "text" },
            disabled: { type: "boolean" },
          }}
          defaults={{ variant: "default", label: "Password" }}
        />
      }
      examples={
        <Example
          title="Show and hide"
          description="A button inside the field reveals the text."
          code={`<Password label="Password" autoComplete="new-password" />`}
        >
          {(look) => (
            <>
              <Password
                themeVariant={look}
                id={`password-${look ?? "default"}`}
                label="Password"
                autoComplete="new-password"
              />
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
            { name: "...", type: "input attributes", description: "Native input attributes except type. There is no endAdornment: the field uses it for the show button." },
          ],
        },
      ]}
    />
  );
}
