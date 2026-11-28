import type { CSSProperties } from "react";
import type { Palette } from "../types/palette";

export const glassBox = (p: Palette, radius = 22): CSSProperties => ({
  background: p.glass,
  border: `1px solid ${p.edge}`,
  borderRadius: radius,
});

export const h2Style: CSSProperties = {
  margin: 0,
  fontWeight: 800,
  fontSize: "clamp(32px, 4.5vw, 52px)",
  lineHeight: 1.05,
  letterSpacing: "-0.04em",
  textWrap: "balance",
};
