import { useEffect, useState, type CSSProperties } from "react";
import { CODE_BG, CODE_TEXT, tokenColors } from "../../constants/codeTheme";
import { MONO } from "../../constants/landing";
import type { Language } from "../../types/code";
import { highlight } from "../../utils/highlight";

type CodeBlockProps = {
  children: string;
  language?: Language;
  /** Names the snippet for screen readers. */
  label?: string;
  /** No language row: the copy button sits beside the code. For short snippets. */
  compact?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Dark code panel with TS / TSX highlighting and a copy button. */
export default function CodeBlock({
  children,
  language = "tsx",
  label = "Code",
  compact = false,
  className = "",
  style,
}: CodeBlockProps) {
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (copy === "idle") return;
    const timer = setTimeout(() => setCopy("idle"), 3000);
    return () => clearTimeout(timer);
  }, [copy]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  };

  return (
    <div
      className={`relative flex min-w-0 ${compact ? "flex-row-reverse items-start" : "flex-col"} ${className}`}
      style={{
        borderRadius: compact ? 12 : 18,
        background: CODE_BG,
        color: CODE_TEXT,
        fontFamily: MONO,
        ...style,
      }}
    >
      <div className={compact ? "shrink-0 p-1.5" : "flex items-center justify-between gap-3 pl-5.5 pr-2 pt-2"}>
        {!compact && (
          <span aria-hidden="true" style={{ fontSize: 12, color: tokenColors.comment }}>
            {language}
          </span>
        )}
        <button
          type="button"
          onClick={() => void copyCode()}
          aria-label={`Copy ${label}`}
          className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-violet-400"
          style={{ border: 0, color: "#C4B5FD" }}
        >
          {copy === "copied" ? "Copied" : copy === "failed" ? "Copy failed" : "Copy"}
        </button>
      </div>
      <pre
        tabIndex={0}
        aria-label={label}
        className={`m-0 min-w-0 overflow-x-auto focus-visible:outline-2 focus-visible:outline-violet-400 ${compact ? "flex-1 py-2 pl-4" : "px-5.5 pt-1 pb-5"}`}
        style={{ fontFamily: MONO, fontSize: 13, lineHeight: 1.75 }}
      >
        <code style={{ fontFamily: "inherit" }}>
          {highlight(children, language).map(({ type, value }, i) =>
            type === "plain" ? (
              value
            ) : (
              <span key={i} style={{ color: tokenColors[type] }}>
                {value}
              </span>
            ),
          )}
        </code>
      </pre>
      <span role="status" className="sr-only">
        {copy === "copied"
          ? "Copied to the clipboard."
          : copy === "failed"
            ? "Couldn't copy. Select the code and copy it by hand."
            : ""}
      </span>
    </div>
  );
}
