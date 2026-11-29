import { DatePicker } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import WithState from "../../../components/docs/withState";
import Playground from "../../../components/playground/playground";

export default function DatePickerPage() {
  return (
    <ComponentDoc
      name="DatePicker"
      importCode={`import { DatePicker } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { format: "YYYY-MM-DD", weekStartsOn: 0 }, rename: { value: "defaultValue" } }}
          previewHeight={580}
          component={DatePicker}
          name="DatePicker"
          previewWidth={280}
          controls={{
            format: { type: "select", options: ["YYYY-MM-DD", "DD/MM/YYYY", "D MMM YYYY"] },
            locale: { type: "select", options: ["en", "es", "fr"] },
            weekStartsOn: { type: "number", min: 0, max: 6 },
            label: { type: "text" },
            disabled: { type: "boolean" },
          }}
          defaults={{ format: "YYYY-MM-DD", locale: "en", weekStartsOn: 1, label: "Date" }}
          render={(props, setProp) => (
            <DatePicker {...props} onChange={(value) => setProp("value", value)} />
          )}
        />
      }
      examples={
        <Example
          title="Controlled"
          description="The value is always YYYY-MM-DD; format only changes what you see."
          code={`const [date, setDate] = useState("");

<DatePicker label="Date" format="DD/MM/YYYY" value={date} onChange={setDate} />`}
        >
          {(look) => (
            <>
              <WithState initial="">
                {(date, setDate) => (
                  <>
                    <DatePicker themeVariant={look} label="Date" format="DD/MM/YYYY" value={date} onChange={setDate} />
                    <p className="text-sm opacity-70">Value: {date}</p>
                  </>
                )}
              </WithState>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "value", type: "string", description: "Date as YYYY-MM-DD, when you control it." },
            { name: "defaultValue", type: "string", description: "Initial date.", default: "\"\"" },
            { name: "onChange", type: "(value: string) => void", description: "Always receives YYYY-MM-DD, whatever the format is." },
            { name: "format", type: "string", description: "Display format: YYYY, YY, MMMM, MMM, MM, M, DD, D.", default: "\"YYYY-MM-DD\"" },
            { name: "locale", type: "string", description: "Language of month and weekday names." },
            { name: "weekStartsOn", type: "number", description: "0 is Sunday, 1 is Monday.", default: "0" },
            { name: "min, max", type: "string", description: "Selectable range, as YYYY-MM-DD." },
            { name: "placeholder", type: "string", description: "Shown while there is no date.", default: "\"Select a date\"" },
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
