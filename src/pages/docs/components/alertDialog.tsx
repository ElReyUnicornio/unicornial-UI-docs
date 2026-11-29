import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import AlertTrigger from "../../../components/docs/demos/alertTrigger";
import Playground from "../../../components/playground/playground";

export default function AlertDialogPage() {
  return (
    <ComponentDoc
      name="showAlert"
      importCode={`import { showAlert } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={AlertTrigger}
          name="showAlert"
          controls={{
            type: { type: "select", options: ["info", "success", "warning", "error"] },
            message: { type: "text" },
          }}
          defaults={{ type: "warning", message: "Are you sure?" }}
          code={({ type, message, themeVariant }) =>
            `showAlert("${type}", ${JSON.stringify(message)}${themeVariant ? `, "${themeVariant}"` : ""});`
          }
        />
      }
      examples={
        <Example
          title="Confirm or reject"
          code={`showAlert("warning", "Are you sure?")
  .onConfirm(() => remove())
  .onReject(() => keep());

// it is also a promise
const confirmed = await showAlert("warning", "Are you sure?");`}
        >
          {(look) => (
            <>
              <div>
                <AlertTrigger themeVariant={look} />
              </div>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "showAlert arguments",
          rows: [
            { name: "type", type: "\"info\" | \"success\" | \"warning\" | \"error\"", description: "Severity.", required: true },
            { name: "message", type: "ReactNode", description: "The question to answer.", required: true },
            { name: "themeVariant", type: "string", description: "Look of the dialog." },
          ],
        },
        {
          title: "Returns",
          rows: [
            { name: "AlertHandle", type: "Promise<boolean>", description: "Resolves true on confirm and false on reject or dismiss. It never rejects." },
            { name: "onConfirm, onReject", type: "(callback: () => void) => AlertHandle", description: "Chainable callbacks." },
            { name: "close", type: "() => void", description: "Closes the dialog from code." },
          ],
        },
      ]}
      themed={false}
    />
  );
}
