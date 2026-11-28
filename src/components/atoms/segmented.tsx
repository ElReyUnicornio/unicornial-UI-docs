import { ACCENT } from "../../constants/landing";

export default function Segmented<T extends string>({
  label,
  options,
  value,
  onPick,
  cols,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onPick: (v: T) => void;
  cols?: number;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-2">
      <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.75 }}>{label}</span>
      <div
        className={cols ? "grid gap-1" : "flex gap-1"}
        style={{
          padding: 4,
          background: "rgba(127,127,160,0.14)",
          borderRadius: 14,
          ...(cols ? { gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` } : {}),
        }}
      >
        {options.map((o) => {
          const on = o === value;
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(o)}
              style={{
                flex: 1,
                minHeight: 44,
                padding: "0 10px",
                border: 0,
                borderRadius: 10,
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 500,
                background: on ? ACCENT : "transparent",
                color: on ? "#fff" : "inherit",
              }}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}
