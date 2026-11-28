import { useEffect, useState, type CSSProperties } from "react";
import { MONO } from "../../constants/landing";
import type { Palette } from "../../types/palette";

const commands = {
  npm: "npm i unicornial-ui",
  pnpm: "pnpm add unicornial-ui",
  yarn: "yarn add unicornial-ui",
};
type Pm = keyof typeof commands;

export default function InstallBox({ p }: { p: Palette }) {
  const [pm, setPm] = useState<Pm>("npm");
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const order = Object.keys(commands) as Pm[];
  const pill: CSSProperties = {
    minHeight: 36,
    border: 0,
    borderRadius: 999,
    cursor: "pointer",
    fontSize: 12,
    fontFamily: MONO,
    padding: "0 12px",
  };

  useEffect(() => {
    if (copy === "idle") return;
    const timer = setTimeout(() => setCopy("idle"), 4000);
    return () => clearTimeout(timer);
  }, [copy]);

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(commands[pm]);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  };

  return (
    <div
      className="flex flex-col gap-1 w-full sm:w-auto"
      style={{
        padding: 8,
        borderRadius: 22,
        background: p.glassStrong,
        border: `1px solid ${p.edge}`,
        fontFamily: MONO,
        fontSize: 14,
      }}
    >
      <div role="group" aria-label="Package manager" className="flex gap-1">
        {order.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={pm === name}
            onClick={() => {
              setPm(name);
              setCopy("idle");
            }}
            style={{
              ...pill,
              background: pm === name ? "rgba(127,127,160,0.2)" : "transparent",
              color: p.body,
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3">
        <code
          className="min-w-0 overflow-x-auto whitespace-nowrap"
          style={{ color: p.ink, paddingLeft: 12 }}
        >
          <span style={{ color: p.muted }}>$ </span>
          {commands[pm]}
        </code>
        <button
          type="button"
          aria-label={copy === "copied" ? "Copied" : "Copy install command"}
          onClick={() => void copyCommand()}
          style={{
            ...pill,
            minHeight: 44,
            background: "transparent",
            fontWeight: 600,
            color: p.link,
          }}
        >
          {copy === "copied" ? "Copied" : "Copy"}
        </button>
      </div>
      <span
        role="status"
        className={copy === "failed" ? "px-3 pb-1 text-xs" : "sr-only"}
        style={{ color: p.ink }}
      >
        {copy === "copied"
          ? "Install command copied."
          : copy === "failed"
            ? "Couldn't copy. Select the command and copy it by hand."
            : ""}
      </span>
    </div>
  );
}
