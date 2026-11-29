import type { ReactNode } from "react";
import { Surface, useTheme } from "unicornial-ui";
import { glassBackdrop } from "../../constants/docs";

type PreviewBoxProps = {
  look?: string;
  /** Names the look when there are several previews. */
  label?: string;
  children: ReactNode;
};

/** A live example on the background its look needs. */
export default function PreviewBox({ look, label, children }: PreviewBoxProps) {
  const { currentColors } = useTheme();
  return (
    <section
      aria-label={label && `${label} look`}
      className="flex min-w-0 flex-col gap-2 rounded-xl border p-3"
      style={{
        borderColor: currentColors.border,
        // glass needs something behind it to blur
        backgroundImage: look === "glass" ? glassBackdrop : undefined,
      }}
    >
      {label && <span className="text-xs font-semibold">{label}</span>}
      <Surface themeVariant={look} className="flex min-w-0 flex-1 flex-col gap-3">
        {children}
      </Surface>
    </section>
  );
}
