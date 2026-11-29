import { Alert } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";

const variants = ["info", "success", "warning", "error"] as const;

export default function AlertPage() {
  return (
    <ComponentDoc
      name="Alert"
      importCode={`import { Alert } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { variant: "info" } }}
          component={Alert}
          name="Alert"
          previewWidth={360}
          controls={{ variant: { type: "select", options: variants }, children: { type: "text" } }}
          defaults={{ variant: "info", children: "Your changes were saved." }}
        />
      }
      examples={
        <Example
          title="Variants"
          code={`<Alert variant="info">This is an info message.</Alert>
<Alert variant="success">This is a success message.</Alert>
<Alert variant="warning">This is a warning message.</Alert>
<Alert variant="error">This is an error message.</Alert>`}
        >
          {(look) => (
            <>
              {variants.map((variant) => (
                <Alert key={variant} variant={variant} themeVariant={look}>
                  This is {/^[aeiou]/.test(variant) ? "an" : "a"} {variant} message.
                </Alert>
              ))}
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "variant", type: "\"info\" | \"success\" | \"warning\" | \"error\"", description: "Severity of the message.", default: "\"info\"" },
            { name: "children", type: "ReactNode", description: "The message." },
            { name: "...", type: "div attributes", description: "Everything a native <div> accepts." },
          ],
        },
      ]}
    />
  );
}
