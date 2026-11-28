import { Input, Select, Spinner, Switch } from "unicornial-ui";
import type { Control } from "../../types/playground";
import Segmented from "../atoms/segmented";

type ControlFieldProps = {
  name: string;
  control: Control;
  value: unknown;
  onChange: (value: unknown) => void;
};

export default function ControlField({ name, control, value, onChange }: ControlFieldProps) {
  const label = control.label ?? name;

  switch (control.type) {
    case "boolean":
      return <Switch label={label} checked={Boolean(value)} onChange={onChange} />;
    case "text":
      return (
        <Input
          label={label}
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "number":
      return (
        <Spinner
          label={label}
          value={typeof value === "number" ? value : (control.min ?? 0)}
          min={control.min}
          max={control.max}
          step={control.step}
          onChange={onChange}
        />
      );
    case "select": {
      // the inputs work with strings; this gives back the original option, numbers included
      const options = control.options.map(String);
      const pick = (text: string) => onChange(control.options[options.indexOf(text)]);
      const current = value === undefined ? "" : String(value);
      return options.length > 4 ? (
        <Select
          label={label}
          value={current}
          options={options.map((option) => ({ value: option, label: option }))}
          onChange={pick}
        />
      ) : (
        <Segmented
          label={label}
          options={options}
          value={current}
          onPick={pick}
          cols={options.length === 4 ? 2 : undefined}
        />
      );
    }
  }
}
