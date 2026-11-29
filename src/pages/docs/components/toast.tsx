import { Button, showToast } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import ToastTrigger from "../../../components/docs/demos/toastTrigger";
import Playground from "../../../components/playground/playground";
import { Row } from "../ui";

export default function ToastPage() {
  return (
    <ComponentDoc
      name="showToast"
      importCode={`import { showToast } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={ToastTrigger}
          name="showToast"
          controls={{
            message: { type: "text" },
            color: { type: "select", options: ["info", "success", "warning", "error"] },
            duration: { type: "number", min: 0, max: 10000, step: 1000 },
          }}
          defaults={{ message: "Saved", color: "success", duration: 4000 }}
          code={({ message, color, duration, themeVariant }) =>
            `showToast(${JSON.stringify(message)}, "${color}", undefined, ${duration}, ${JSON.stringify(themeVariant)});`
          }
        />
      }
      examples={
        <Example
          title="Close it from code"
          description="A duration of 0 keeps the toast open."
          code={`const toast = showToast("Uploading…", "info", undefined, 0);
await upload();
toast.close();`}
        >
          {(look) => (
            <>
              <Row>
                <Button
                  type="button"
                  variant="outline"
                  themeVariant={look}
                  onClick={() => {
                    const toast = showToast("Uploading…", "info", undefined, 0, look);
                    setTimeout(() => toast.close(), 2000);
                  }}
                >
                  Fake upload
                </Button>
              </Row>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "showToast arguments",
          rows: [
            { name: "message", type: "ReactNode", description: "What the toast says.", required: true },
            { name: "color", type: "\"info\" | \"success\" | \"warning\" | \"error\"", description: "Severity.", default: "\"info\"" },
            { name: "onClick", type: "() => void", description: "Runs when the toast is clicked." },
            { name: "duration", type: "number", description: "Milliseconds on screen. 0 keeps it until closed.", default: "4000" },
            { name: "themeVariant", type: "string", description: "Look of the toast." },
          ],
        },
        {
          title: "Returns",
          rows: [
            { name: "ToastHandle", type: "{ id: number; close: () => void }", description: "Call close() to remove the toast." },
          ],
        },
      ]}
      themed={false}
    />
  );
}
