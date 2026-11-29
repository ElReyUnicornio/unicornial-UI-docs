import type { CSSProperties, ReactNode } from "react";
import { useTheme } from "unicornial-ui";
import { MONO } from "../../constants/landing";
import { stageBackgrounds } from "../../constants/playground";
import type { Look } from "../../types/playground";
import { palette } from "../../utils/palette";
import Handles from "../atoms/handles";

type PlaygroundStageProps = {
  name: string;
  /** Omitted when the component has no looks. */
  look?: Look;
  previewWidth?: number;
  /** Puts the component near the top instead of centered. */
  alignTop?: boolean;
  style?: CSSProperties;
  children: ReactNode;
};

/** The background and selection frame around the live component. */
export default function PlaygroundStage({
  name,
  look,
  previewWidth,
  alignTop,
  style,
  children,
}: PlaygroundStageProps) {
  const { dark } = useTheme();
  const mode = dark.enabled ? "dark" : "light";

  return (
    <div
      className={`playground-stage relative flex flex-1 justify-center ${alignTop ? "items-start" : "items-center"}`}
      style={{
        minHeight: 400,
        padding: "72px 28px",
        background: stageBackgrounds[look ?? "default"][mode],
        ...style,
      }}
    >
      <span
        className="absolute"
        style={{ left: 22, top: 18, fontFamily: MONO, fontSize: 12, color: palette(dark.enabled).muted }}
      >
        {look ? `Look: ${look} · ` : ""}
        {mode}
      </span>
      {/* in a corner, so it never covers a list that opens under the component */}
      <span
        aria-hidden="true"
        className="absolute whitespace-nowrap"
        style={{
          right: 22,
          top: 14,
          padding: "3px 8px",
          borderRadius: 6,
          background: "#7E22CE",
          color: "#fff",
          fontFamily: MONO,
          fontSize: 12,
        }}
      >
        {name}
      </span>
      <div
        className={`relative max-w-full ${previewWidth ? "flex flex-col" : "inline-flex"}`}
        style={{ width: previewWidth }}
      >
        {children}
        <span
          aria-hidden="true"
          className="absolute pointer-events-none"
          style={{ inset: -7, outline: "1.5px solid #A855F7" }}
        />
        <Handles color="#A855F7" inset={11} />
      </div>
    </div>
  );
}
