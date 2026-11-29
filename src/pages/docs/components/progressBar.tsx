import { Button, ProgressBar } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import WithState from "../../../components/docs/withState";
import Playground from "../../../components/playground/playground";
import { Row } from "../ui";

export default function ProgressBarPage() {
  return (
    <ComponentDoc
      name="ProgressBar"
      importCode={`import { ProgressBar } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={ProgressBar}
          name="ProgressBar"
          previewWidth={320}
          controls={{
            value: { type: "number", min: 0, max: 100, step: 10 },
            label: { type: "text" },
            showValue: { type: "boolean" },
            indeterminate: { type: "boolean" },
          }}
          defaults={{ value: 40, label: "Upload", showValue: true }}
        />
      }
      examples={
        <>
          <Example
            title="Value"
            code={`const [progress, setProgress] = useState(40);

<ProgressBar label="Upload" showValue value={progress} />
<Button onClick={() => setProgress((p) => Math.min(100, p + 10))}>+10</Button>`}
          >
            {(look) => (
              <>
                <WithState initial={40}>
                  {(progress, setProgress) => (
                    <>
                      <ProgressBar themeVariant={look} label="Upload" showValue value={progress} />
                      <Row>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          themeVariant={look}
                          onClick={() => setProgress(progress >= 100 ? 0 : progress + 10)}
                        >
                          +10
                        </Button>
                      </Row>
                    </>
                  )}
                </WithState>
              </>
            )}
          </Example>
          <Example title="Indeterminate" code={`<ProgressBar label="Loading" indeterminate />`}>
            {(look) => (
              <>
                <ProgressBar themeVariant={look} label="Loading" indeterminate />
              </>
            )}
          </Example>
        </>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "value", type: "number", description: "Progress so far.", default: "0" },
            { name: "max", type: "number", description: "Value that means done.", default: "100" },
            { name: "label", type: "string", description: "Name of the task." },
            { name: "showValue", type: "boolean", description: "Shows the percentage." },
            { name: "indeterminate", type: "boolean", description: "Ignores value and loops, for unknown durations." },
          ],
        },
      ]}
    />
  );
}
