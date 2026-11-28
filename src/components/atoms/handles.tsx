import type { CSSProperties } from "react";

export default function Handles({ color, inset = 5 }: { color: string; inset?: number }) {
  const base: CSSProperties = {
    position: "absolute",
    width: 8,
    height: 8,
    background: "#fff",
    border: `1.5px solid ${color}`,
  };
  return (
    <>
      <span aria-hidden="true" style={{ ...base, left: -inset, top: -inset }} />
      <span aria-hidden="true" style={{ ...base, right: -inset, top: -inset }} />
      <span aria-hidden="true" style={{ ...base, left: -inset, bottom: -inset }} />
      <span aria-hidden="true" style={{ ...base, right: -inset, bottom: -inset }} />
    </>
  );
}
