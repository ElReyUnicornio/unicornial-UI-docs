import { glassBox } from "../../constants/styles";
import type { Palette } from "../../types/palette";

export default function Stats({ p }: { p: Palette }) {
  const stats = [
    // 1.1.1: 26.4 kB of JS + 6.2 kB of CSS; measure again when the version changes
    ["33 kB", "whole library, JS + CSS, gzipped"],
    ["2", "built-in looks, each in light and dark"],
    ["0", "runtime dependencies"],
    ["Apache 2.0", "open source license"],
  ];
  return (
    <section aria-label="At a glance" className="wrap">
      <div className="grid grid-cols-2 overflow-hidden lg:grid-cols-4" style={glassBox(p)}>
        {stats.map(([value, label]) => (
          <div key={label} className="flex flex-col gap-1 p-5 md:px-7 md:py-6">
            <span
              style={{
                fontWeight: 800,
                fontSize: "clamp(22px, 3.2vw, 36px)",
                letterSpacing: "-0.03em",
              }}
            >
              {value}
            </span>
            <span style={{ fontSize: 14, color: p.muted }}>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
